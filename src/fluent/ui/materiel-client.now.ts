// =============================================================================
// ui/materiel-client.now.ts : le comportement du FORMULAIRE Matériel dans le
// navigateur : un script client et une politique d'interface (UI Policy).
// =============================================================================

// ClientScript : déclare un script exécuté dans le navigateur.
// UiPolicy : règle d'affichage sans code (rendre un champ obligatoire, caché, en lecture seule).
import { ClientScript, UiPolicy } from '@servicenow/sdk/core'

// Script client : réagit au changement du champ "Attribué à".
ClientScript({
    // Identifiant unique dans le code.
    $id: Now.ID['cs_materiel_attribue_a'],
    // Nom visible par les administrateurs.
    name: 'Parc - Réagir au changement de "Attribué à"',
    // Table dont le formulaire est concerné.
    table: 'x_parc_info_materiel',
    // onChange : le script tourne quand la valeur d'un champ change.
    type: 'onChange',
    // Le champ surveillé.
    field: 'assigned_to',
    // "all" : interface classique ET mobile / Service Portal.
    uiType: 'all',
    // Now.include lit le fichier JavaScript au moment du build et le copie dans
    // l'enregistrement. Le chemin est relatif à CE fichier.
    script: Now.include('../../client/materiel-attribue-a.client.js'),
    // Le script est actif.
    active: true,
})

// UI Policy : quand le statut est "Attribué", "Attribué à" devient obligatoire.
UiPolicy({
    // Identifiant unique dans le code.
    $id: Now.ID['uip_materiel_attribue'],
    // Table concernée.
    table: 'x_parc_info_materiel',
    // Description courte visible par les administrateurs.
    shortDescription: 'Parc - Utilisateur obligatoire si le matériel est attribué',
    // Condition (requête encodée) : statut égal à "assigned".
    conditions: 'status=assigned',
    // Appliquer aussi au chargement du formulaire, pas seulement aux changements.
    onLoad: true,
    // Quand la condition redevient fausse, annuler les actions (le champ redevient facultatif).
    reverseIfFalse: true,
    // Ce que fait la politique quand la condition est vraie.
    actions: [
        {
            // Champ concerné.
            field: 'assigned_to',
            // Il devient obligatoire (astérisque rouge, enregistrement bloqué s'il est vide).
            mandatory: true,
            // Et il reste visible.
            visible: true,
        },
    ],
})

// UI Policy : un matériel retiré n'est plus modifiable sur ses champs clés.
UiPolicy({
    // Identifiant unique dans le code.
    $id: Now.ID['uip_materiel_retire'],
    // Table concernée.
    table: 'x_parc_info_materiel',
    // Description courte.
    shortDescription: 'Parc - Matériel retiré en lecture seule',
    // Condition : statut égal à "retired".
    conditions: 'status=retired',
    // Appliquer au chargement.
    onLoad: true,
    // Annuler les actions si la condition devient fausse.
    reverseIfFalse: true,
    // On met en lecture seule l'attribution, le type et le numéro de série.
    actions: [
        { field: 'assigned_to', readOnly: true },
        { field: 'type', readOnly: true },
        { field: 'serial_number', readOnly: true },
    ],
})
