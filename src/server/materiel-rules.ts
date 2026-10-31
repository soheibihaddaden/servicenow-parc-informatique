// =============================================================================
// materiel-rules.ts : le CODE des règles métier (Business Rules) du matériel.
// Une Business Rule est un script que ServiceNow exécute automatiquement côté
// serveur quand un enregistrement est créé, modifié ou supprimé.
// C'est l'équivalent des vérifications que tu faisais dans tes routes FastAPI
// avant le db.commit(), sauf qu'ici elles s'appliquent PARTOUT : formulaire,
// import, API REST, flow... impossible de les contourner.
// Ce fichier ne contient que les fonctions ; c'est business-rules/materiel.now.ts
// qui dit QUAND les exécuter.
// =============================================================================

// gs : objet global du serveur (messages à l'utilisateur, logs...).
// GlideDate : manipule une date (sans heure).
// GlideRecord : un enregistrement de table (comme un objet modèle SQLAlchemy).
import { gs, GlideDate, GlideRecord } from '@servicenow/glide'

// Statuts dans lesquels un matériel ne peut PAS être attribué à quelqu'un.
const STATUTS_INDISPONIBLES = ['in_repair', 'retired']

// -----------------------------------------------------------------------------
// Règle 1 : interdire d'attribuer un matériel en réparation ou retiré.
// Exécutée AVANT l'écriture en base ("before"), uniquement quand le champ
// "Attribué à" vient d'être rempli (condition posée dans le fichier .now.ts).
// - current  : l'enregistrement tel qu'il va être enregistré.
// - previous : l'enregistrement tel qu'il était avant la modification.
// -----------------------------------------------------------------------------
export function verifierDisponibilite(current: GlideRecord<'x_parc_info_materiel'>, previous: GlideRecord<'x_parc_info_materiel'>) {
    // getValue renvoie la valeur TECHNIQUE du champ (ex. "in_repair").
    const statut = current.getValue('status')
    // Si le statut fait partie des statuts indisponibles...
    if (STATUTS_INDISPONIBLES.indexOf(statut) !== -1) {
        // ... on affiche un message d'erreur rouge en haut du formulaire.
        // getDisplayValue renvoie le LIBELLÉ du champ (ex. "En réparation").
        gs.addErrorMessage(
            'Impossible d\'attribuer "' + current.getDisplayValue('name') + '" : son statut est "' +
                current.getDisplayValue('status') + '".'
        )
        // ... et on ANNULE l'enregistrement : rien n'est écrit en base
        // (comme lever une HTTPException 409 dans FastAPI).
        current.setAbortAction(true)
    }
}

// -----------------------------------------------------------------------------
// Règle 2 : garder le statut et l'attribution cohérents.
// Exécutée AVANT l'écriture, après la règle 1 (ordre plus grand).
// On ne fait PAS current.update() dans une règle "before" : les valeurs
// modifiées ici seront enregistrées en même temps que le reste.
// -----------------------------------------------------------------------------
export function synchroniserAttribution(current: GlideRecord<'x_parc_info_materiel'>, previous: GlideRecord<'x_parc_info_materiel'>) {
    // changes() est vrai si la valeur du champ a été modifiée dans cette opération.
    const attributionModifiee = current.assigned_to.changes()
    // nil() est vrai si le champ est vide. On veut savoir s'il y a un utilisateur.
    const aUnUtilisateur = !current.assigned_to.nil()

    // Cas 1 : on vient de donner le matériel à quelqu'un.
    if (attributionModifiee && aUnUtilisateur) {
        // Le statut passe automatiquement à "Attribué".
        current.setValue('status', 'assigned')
        // new GlideDate() = la date du jour ; getByFormat la donne au format interne AAAA-MM-JJ.
        current.setValue('assigned_on', new GlideDate().getByFormat('yyyy-MM-dd'))
        // On s'arrête là pour ce cas.
        return
    }

    // Cas 2 : on vient de vider "Attribué à" alors que le matériel était attribué.
    if (attributionModifiee && !aUnUtilisateur && current.getValue('status') === 'assigned') {
        // Le matériel revient en stock.
        current.setValue('status', 'in_stock')
        // La date d'attribution n'a plus de sens : on la vide.
        current.setValue('assigned_on', '')
        // Fin du cas 2.
        return
    }

    // Cas 3 : le gestionnaire remet le matériel en stock (ou le retire)
    // sans avoir vidé "Attribué à" : on libère l'attribution pour lui.
    const statut = current.getValue('status')
    // On vérifie que c'est bien le statut qui a changé et qu'il reste un utilisateur.
    if (current.status.changes() && (statut === 'in_stock' || statut === 'retired') && aUnUtilisateur) {
        // On vide l'utilisateur...
        current.setValue('assigned_to', '')
        // ... et la date d'attribution.
        current.setValue('assigned_on', '')
        // Message bleu d'information pour expliquer ce qui s'est passé.
        gs.addInfoMessage('Le matériel a été désattribué car son statut est maintenant "' + current.getDisplayValue('status') + '".')
    }
}
