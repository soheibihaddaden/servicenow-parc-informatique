// =============================================================================
// business-rules/licence.now.ts : QUAND exécuter les règles des licences.
// Le code est dans src/server/licence-rules.ts.
// =============================================================================

// Fonction qui déclare une règle métier.
import { BusinessRule } from '@servicenow/sdk/core'
// Les fonctions écrites côté serveur.
import { controlerAttribution, mettreAJourPostes, verifierPostesAchetes } from '../../server/licence-rules'

// Règle 3 : avant d'enregistrer une attribution, refuser les doublons et les
// licences sans poste libre.
BusinessRule({
    // Identifiant unique dans le code.
    $id: Now.ID['br_attribution_controle'],
    // Nom visible par les administrateurs.
    name: 'Parc - Contrôler attribution de licence',
    // Table des attributions.
    table: 'x_parc_info_attribution',
    // Avant l'écriture, pour pouvoir annuler.
    when: 'before',
    // À la création, et à la modification...
    action: ['insert', 'update'],
    // ... mais seulement si la licence ou l'utilisateur change.
    filterCondition: 'licenceVALCHANGES^ORassigned_toVALCHANGES',
    // Ordre d'exécution.
    order: 100,
    // La fonction à exécuter.
    script: controlerAttribution,
    // Active.
    active: true,
})

// Règle 4 : après chaque création, modification ou suppression d'attribution,
// recalculer "Postes utilisés" sur la licence et alerter si elle est pleine.
BusinessRule({
    // Identifiant unique dans le code.
    $id: Now.ID['br_attribution_compteur'],
    // Nom visible par les administrateurs.
    name: 'Parc - Recalculer postes utilisés',
    // Table des attributions.
    table: 'x_parc_info_attribution',
    // "after" : APRÈS l'écriture, quand l'attribution est bien en base
    // (le comptage la prend donc en compte).
    when: 'after',
    // Les trois opérations changent le nombre de postes utilisés.
    action: ['insert', 'update', 'delete'],
    // Ordre d'exécution.
    order: 100,
    // La fonction à exécuter.
    script: mettreAJourPostes,
    // Active.
    active: true,
})

// Règle 5 : interdire de baisser "Postes achetés" sous le nombre déjà attribué.
BusinessRule({
    // Identifiant unique dans le code.
    $id: Now.ID['br_licence_postes'],
    // Nom visible par les administrateurs.
    name: 'Parc - Vérifier postes achetés',
    // Table des licences.
    table: 'x_parc_info_licence',
    // Avant l'écriture, pour pouvoir annuler.
    when: 'before',
    // Seulement à la modification (une licence neuve n'a aucune attribution).
    action: ['update'],
    // Seulement si le nombre de postes achetés change.
    filterCondition: 'total_seatsVALCHANGES',
    // Ordre d'exécution.
    order: 100,
    // La fonction à exécuter.
    script: verifierPostesAchetes,
    // Active.
    active: true,
})
