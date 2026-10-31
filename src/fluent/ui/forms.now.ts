// =============================================================================
// ui/forms.now.ts : la DISPOSITION des formulaires (quels champs, dans quel ordre,
// sur une ou deux colonnes). Règle du SDK : chaque nouvelle table doit avoir
// un formulaire sur la vue par défaut, sinon il serait vide à l'ouverture.
// =============================================================================

// Form : déclare un formulaire. default_view : la vue standard ("Default view").
import { Form, default_view } from '@servicenow/sdk/core'

// -----------------------------------------------------------------------------
// Formulaire Matériel
// -----------------------------------------------------------------------------
Form({
    // Table du formulaire.
    table: 'x_parc_info_materiel',
    // Vue par défaut.
    view: default_view,
    // Un formulaire est découpé en sections (onglets / blocs avec un titre).
    sections: [
        {
            // Titre de la première section.
            caption: 'Matériel',
            // Contenu de la section : une suite de blocs de mise en page.
            content: [
                {
                    // Deux colonnes : identité à gauche, attribution à droite.
                    layout: 'two-column',
                    // Colonne de gauche : chaque élément est un champ de la table.
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'name', type: 'table_field' },
                        { field: 'type', type: 'table_field' },
                        { field: 'serial_number', type: 'table_field' },
                    ],
                    // Colonne de droite.
                    rightElements: [
                        { field: 'status', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                        { field: 'assigned_on', type: 'table_field' },
                    ],
                },
                {
                    // Une seule colonne pleine largeur pour les notes.
                    layout: 'one-column',
                    elements: [{ field: 'notes', type: 'table_field' }],
                },
            ],
        },
        {
            // Deuxième section : les informations d'achat.
            caption: 'Achat et garantie',
            content: [
                {
                    // Deux colonnes : date d'achat à gauche, fin de garantie à droite.
                    layout: 'two-column',
                    leftElements: [{ field: 'purchase_date', type: 'table_field' }],
                    rightElements: [{ field: 'warranty_end', type: 'table_field' }],
                },
            ],
        },
    ],
})

// -----------------------------------------------------------------------------
// Formulaire Licence
// -----------------------------------------------------------------------------
Form({
    // Table du formulaire.
    table: 'x_parc_info_licence',
    // Vue par défaut.
    view: default_view,
    sections: [
        {
            // Section principale.
            caption: 'Licence',
            content: [
                {
                    // Deux colonnes.
                    layout: 'two-column',
                    // À gauche : le logiciel.
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'vendor', type: 'table_field' },
                        { field: 'expiration_date', type: 'table_field' },
                    ],
                    // À droite : les compteurs de postes.
                    rightElements: [
                        { field: 'total_seats', type: 'table_field' },
                        { field: 'used_seats', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            // Section dédiée à la liste liée (règle du SDK : une liste dans sa propre section).
            caption: 'Utilisateurs de la licence',
            content: [
                {
                    // Une colonne pleine largeur.
                    layout: 'one-column',
                    elements: [
                        {
                            // "list" : une liste d'enregistrements liés, intégrée au formulaire.
                            type: 'list',
                            // "12M" = un-à-plusieurs (one to many) : une licence -> plusieurs attributions.
                            listType: '12M',
                            // Table enfant + colonne qui pointe vers la licence.
                            listRef: 'x_parc_info_attribution.licence',
                        },
                    ],
                },
            ],
        },
    ],
})

// -----------------------------------------------------------------------------
// Formulaire Attribution de licence
// -----------------------------------------------------------------------------
Form({
    // Table du formulaire.
    table: 'x_parc_info_attribution',
    // Vue par défaut.
    view: default_view,
    sections: [
        {
            // Une seule section, une seule colonne : le formulaire est court.
            caption: 'Attribution de licence',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'licence', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                        { field: 'assigned_on', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
