// =============================================================================
// licence-rules.ts : le code des règles métier des licences.
// - contrôler qu'il reste un poste libre avant d'attribuer une licence ;
// - interdire qu'un utilisateur reçoive deux fois la même licence ;
// - recalculer le nombre de postes utilisés après chaque changement ;
// - interdire de baisser le nombre de postes achetés sous le nombre utilisé.
// =============================================================================

// GlideAggregate : fait des calculs SQL (COUNT, SUM...) côté base,
// comme func.count() en SQLAlchemy. Plus rapide que de parcourir les lignes.
import { gs, GlideAggregate, GlideDate, GlideRecord } from '@servicenow/glide'

// Nom de la table des attributions, réutilisé plusieurs fois.
const TABLE_ATTRIBUTION = 'x_parc_info_attribution'

// -----------------------------------------------------------------------------
// Fonction utilitaire : compte les attributions d'une licence.
// licenceId    : sys_id de la licence.
// exclureId    : sys_id d'une attribution à ne pas compter (celle en cours
//                de modification), ou chaîne vide.
// Renvoie un nombre.
// -----------------------------------------------------------------------------
export function compterAttributions(licenceId: string, exclureId: string): number {
    // On prépare une requête d'agrégat sur la table des attributions.
    const ga = new GlideAggregate(TABLE_ATTRIBUTION)
    // WHERE licence = licenceId (sur GlideAggregate, l'opérateur "=" doit être écrit).
    ga.addQuery('licence', '=', licenceId)
    // Si on doit exclure une attribution : AND sys_id != exclureId
    if (exclureId) {
        ga.addQuery('sys_id', '!=', exclureId)
    }
    // SELECT COUNT(*). Le 2e argument (champ de regroupement) vaut null : pas de GROUP BY.
    ga.addAggregate('COUNT', null)
    // Exécute la requête en base.
    ga.query()
    // next() se place sur la ligne de résultat ; s'il y en a une, on lit le total.
    // getAggregate renvoie du texte : parseInt le convertit en nombre (base 10).
    return ga.next() ? parseInt(ga.getAggregate('COUNT', null), 10) : 0
}

// -----------------------------------------------------------------------------
// Règle 3 : AVANT d'enregistrer une attribution, vérifier qu'elle est possible.
// -----------------------------------------------------------------------------
export function controlerAttribution(current: GlideRecord<'x_parc_info_attribution'>, previous: GlideRecord<'x_parc_info_attribution'>) {
    // sys_id de la licence choisie dans le formulaire.
    const licenceId = current.getValue('licence')
    // sys_id de l'utilisateur choisi.
    const userId = current.getValue('assigned_to')

    // --- Contrôle 1 : pas de doublon (même utilisateur, même licence) ---
    // GlideRecord = une requête SELECT sur la table des attributions.
    const doublon = new GlideRecord(TABLE_ATTRIBUTION)
    // WHERE licence = licenceId
    doublon.addQuery('licence', licenceId)
    // AND assigned_to = userId
    doublon.addQuery('assigned_to', userId)
    // AND sys_id != (cette attribution) : utile quand on MODIFIE une attribution.
    doublon.addQuery('sys_id', '!=', current.getUniqueValue())
    // LIMIT 1 : on veut juste savoir s'il en existe une.
    doublon.setLimit(1)
    // Exécute la requête.
    doublon.query()
    // next() renvoie vrai si au moins une ligne a été trouvée.
    if (doublon.next()) {
        // Message d'erreur clair pour l'utilisateur.
        gs.addErrorMessage(current.getDisplayValue('assigned_to') + ' possède déjà la licence ' + current.getDisplayValue('licence') + '.')
        // On annule l'enregistrement.
        current.setAbortAction(true)
        // Inutile de faire le contrôle suivant.
        return
    }

    // --- Contrôle 2 : il reste au moins un poste libre ---
    // On charge la licence pour lire son nombre de postes achetés.
    const licence = new GlideRecord('x_parc_info_licence')
    // get(sys_id) charge UN enregistrement par son identifiant (comme db.get()).
    if (!licence.get(licenceId)) {
        // Licence introuvable : on ne peut rien vérifier, on laisse la plateforme
        // refuser la référence invalide.
        return
    }
    // Nombre de postes achetés, converti en nombre.
    const total = parseInt(licence.getValue('total_seats'), 10)
    // Nombre d'attributions existantes (sans compter celle en cours).
    const utilises = compterAttributions(licenceId, current.getUniqueValue())
    // S'il n'y a plus de place...
    if (utilises >= total) {
        // ... on prévient l'utilisateur ...
        gs.addErrorMessage('La licence ' + licence.getDisplayValue('name') + " n'a plus de poste libre (" + utilises + '/' + total + ').')
        // ... et on annule.
        current.setAbortAction(true)
        // Fin de la règle.
        return
    }

    // Tout est bon : on date l'attribution si ce n'est pas déjà fait.
    if (current.assigned_on.nil()) {
        // new GlideDate() = la date du jour, écrite au format interne AAAA-MM-JJ.
        current.setValue('assigned_on', new GlideDate().getByFormat('yyyy-MM-dd'))
    }
}

// -----------------------------------------------------------------------------
// Fonction utilitaire : recalcule et enregistre "Postes utilisés" d'une licence.
// Renvoie la licence mise à jour (ou null si elle n'existe plus).
// -----------------------------------------------------------------------------
export function recalculerPostes(licenceId: string): GlideRecord<'x_parc_info_licence'> | null {
    // Sans identifiant, rien à faire.
    if (!licenceId) {
        return null
    }
    // On charge la licence.
    const licence = new GlideRecord('x_parc_info_licence')
    // Si elle a été supprimée entre-temps, on s'arrête.
    if (!licence.get(licenceId)) {
        return null
    }
    // On écrit le nouveau nombre de postes utilisés (exclureId vide : on compte tout).
    licence.setValue('used_seats', compterAttributions(licenceId, ''))
    // update() enregistre la licence en base. C'est permis ici car on est dans
    // une règle "after" et qu'on modifie un AUTRE enregistrement que current.
    licence.update()
    // On renvoie la licence pour que l'appelant puisse lire ses valeurs.
    return licence
}

// -----------------------------------------------------------------------------
// Règle 4 : APRÈS une création, modification ou suppression d'attribution,
// mettre à jour le compteur de la licence et alerter si elle est pleine.
// -----------------------------------------------------------------------------
export function mettreAJourPostes(current: GlideRecord<'x_parc_info_attribution'>, previous: GlideRecord<'x_parc_info_attribution'>) {
    // On recalcule la licence actuelle de l'attribution.
    const licence = recalculerPostes(current.getValue('licence'))
    // Si l'attribution a changé de licence, l'ancienne licence récupère un poste.
    // previous est vide (null) lors d'une création, d'où la vérification.
    if (previous && previous.getValue('licence') && previous.getValue('licence') !== current.getValue('licence')) {
        recalculerPostes(previous.getValue('licence'))
    }
    // Alerte quand la licence vient d'être remplie (sauf si on vient de supprimer).
    if (licence && current.operation() !== 'delete') {
        // On relit les deux compteurs en nombres.
        const utilises = parseInt(licence.getValue('used_seats'), 10)
        const total = parseInt(licence.getValue('total_seats'), 10)
        // Plus aucune place : avertissement visible par le gestionnaire.
        if (utilises >= total) {
            gs.addInfoMessage('Attention : la licence ' + licence.getDisplayValue('name') + " n'a plus aucun poste libre. Pensez à en racheter.")
        }
    }
}

// -----------------------------------------------------------------------------
// Règle 5 : AVANT de modifier une licence, interdire de baisser le nombre de
// postes achetés en dessous du nombre de postes déjà attribués.
// -----------------------------------------------------------------------------
export function verifierPostesAchetes(current: GlideRecord<'x_parc_info_licence'>, previous: GlideRecord<'x_parc_info_licence'>) {
    // Nouveau nombre de postes achetés saisi par l'utilisateur.
    const total = parseInt(current.getValue('total_seats'), 10)
    // Nombre réel d'attributions en base (on recompte, on ne fait pas confiance au champ).
    const utilises = compterAttributions(current.getUniqueValue(), '')
    // Si on descend sous le nombre utilisé...
    if (total < utilises) {
        // ... message d'erreur ...
        gs.addErrorMessage('Impossible : ' + utilises + ' postes sont déjà attribués. Retirez des attributions avant de baisser le nombre de postes.')
        // ... et annulation.
        current.setAbortAction(true)
    }
}
