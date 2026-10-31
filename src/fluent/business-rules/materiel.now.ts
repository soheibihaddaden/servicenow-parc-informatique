// =============================================================================
// business-rules/materiel.now.ts : QUAND exécuter les règles du matériel.
// Le code des règles est dans src/server/materiel-rules.ts ; ici on déclare
// sur quelle table, à quel moment et dans quel ordre elles tournent.
// =============================================================================

// BusinessRule : déclare une règle métier (enregistrement de la table sys_script).
import { BusinessRule } from '@servicenow/sdk/core'
// On importe les fonctions TypeScript écrites côté serveur.
import { verifierDisponibilite, synchroniserAttribution } from '../../server/materiel-rules'

// Règle 1 : bloquer l'attribution d'un matériel en réparation ou retiré.
BusinessRule({
    // Identifiant unique dans le code.
    $id: Now.ID['br_materiel_disponibilite'],
    // Nom visible par les administrateurs dans la liste des règles métier.
    name: 'Parc - Bloquer attribution matériel indisponible',
    // Table surveillée.
    table: 'x_parc_info_materiel',
    // "before" : la règle tourne AVANT l'écriture en base, elle peut donc l'annuler.
    when: 'before',
    // Opérations concernées : création et modification.
    action: ['insert', 'update'],
    // Ordre d'exécution : 100 passe avant la règle 2 (ordre 200).
    order: 100,
    // Condition (requête encodée ServiceNow) : seulement si "Attribué à" a changé
    // ET n'est pas vide, c'est-à-dire quand on attribue le matériel à quelqu'un.
    filterCondition: 'assigned_toVALCHANGES^assigned_toISNOTEMPTY',
    // La fonction à exécuter.
    script: verifierDisponibilite,
    // La règle est active.
    active: true,
})

// Règle 2 : synchroniser le statut avec le champ "Attribué à".
BusinessRule({
    // Identifiant unique dans le code.
    $id: Now.ID['br_materiel_synchro'],
    // Nom visible par les administrateurs.
    name: 'Parc - Synchroniser statut et attribution',
    // Table surveillée.
    table: 'x_parc_info_materiel',
    // Avant l'écriture : on modifie current, qui sera enregistré juste après.
    when: 'before',
    // Création et modification.
    action: ['insert', 'update'],
    // Après la règle 1 : si elle a annulé, celle-ci ne change plus rien d'utile.
    order: 200,
    // Seulement si l'attribution OU le statut a changé (^OR = "ou").
    filterCondition: 'assigned_toVALCHANGES^ORstatusVALCHANGES',
    // La fonction à exécuter.
    script: synchroniserAttribution,
    // La règle est active.
    active: true,
})
