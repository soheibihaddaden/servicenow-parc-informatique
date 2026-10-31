// =============================================================================
// licence.now.ts : deux tables.
//   1. "Licence" : un logiciel acheté pour un nombre limité de postes.
//   2. "Attribution de licence" : qui utilise quelle licence (table de liaison,
//      comme une table d'association plusieurs-à-plusieurs en SQL).
// =============================================================================

// On importe les types de colonnes utilisés dans ce fichier.
// IntegerColumn : nombre entier (comme Integer en SQLAlchemy).
import { Table, StringColumn, IntegerColumn, DateColumn, ReferenceColumn } from '@servicenow/sdk/core'

// ---------------------------------------------------------------------------
// Table 1 : Licence
// ---------------------------------------------------------------------------
// Le nom de la variable est égal au nom de la table (règle du SDK).
export const x_parc_info_licence = Table({
    // Nom technique (scope + nom, 30 caractères maximum).
    name: 'x_parc_info_licence',
    // Libellé affiché.
    label: 'Licence',
    // Colonne affichée quand une attribution pointe vers une licence.
    display: 'name',
    // Historique des modifications activé.
    audit: true,
    // Les colonnes de la table.
    schema: {
        // Nom du logiciel, par exemple "Microsoft 365 E3".
        name: StringColumn({ label: 'Logiciel', mandatory: true, maxLength: 100 }),
        // Éditeur du logiciel (Microsoft, Adobe, JetBrains...).
        vendor: StringColumn({ label: 'Éditeur', maxLength: 100 }),
        // Nombre de postes achetés.
        total_seats: IntegerColumn({
            // Libellé de la colonne.
            label: 'Postes achetés',
            // Obligatoire.
            mandatory: true,
            // min : au moins 1 poste (contrôle fait par la plateforme).
            min: 1,
            // Valeur par défaut. Les valeurs par défaut s'écrivent en texte.
            default: '1',
        }),
        // Nombre de postes déjà attribués. Ce n'est PAS l'utilisateur qui le saisit :
        // une règle métier le recalcule à chaque attribution ou retrait.
        used_seats: IntegerColumn({
            // Libellé de la colonne.
            label: 'Postes utilisés',
            // Lecture seule dans le formulaire.
            readOnly: true,
            // Une nouvelle licence n'est utilisée par personne.
            default: '0',
        }),
        // Date de fin du contrat de licence.
        expiration_date: DateColumn({ label: "Date d'expiration" }),
    },
})

// ---------------------------------------------------------------------------
// Table 2 : Attribution de licence (lien licence <-> utilisateur)
// ---------------------------------------------------------------------------
// "x_parc_info_licence_attribution" ferait 31 caractères (limite 30),
// d'où le nom plus court "x_parc_info_attribution".
export const x_parc_info_attribution = Table({
    // Nom technique.
    name: 'x_parc_info_attribution',
    // Libellé affiché.
    label: 'Attribution de licence',
    // Historique des modifications activé.
    audit: true,
    // Les colonnes de la table.
    schema: {
        // La licence attribuée : clé étrangère vers la table Licence ci-dessus.
        licence: ReferenceColumn({
            // Libellé de la colonne.
            label: 'Licence',
            // Table ciblée.
            referenceTable: 'x_parc_info_licence',
            // Obligatoire.
            mandatory: true,
            // Si on supprime la licence, ses attributions sont supprimées aussi
            // (équivalent de ondelete="CASCADE").
            cascadeRule: 'cascade',
        }),
        // L'utilisateur qui reçoit la licence (table sys_user de ServiceNow).
        assigned_to: ReferenceColumn({
            // Libellé de la colonne.
            label: 'Utilisateur',
            // Table ciblée.
            referenceTable: 'sys_user',
            // Obligatoire.
            mandatory: true,
            // Si l'utilisateur est supprimé, son attribution disparaît : le poste se libère.
            cascadeRule: 'cascade',
        }),
        // Date de l'attribution, remplie automatiquement par une règle métier.
        assigned_on: DateColumn({ label: 'Attribuée le', readOnly: true }),
    },
})
