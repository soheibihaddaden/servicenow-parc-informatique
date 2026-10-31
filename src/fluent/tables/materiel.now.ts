// =============================================================================
// materiel.now.ts : la TABLE "Matériel" (PC portables, PC fixes, écrans).
// C'est l'équivalent d'un modèle SQLAlchemy dans tes API FastAPI : on décrit
// les colonnes, et ServiceNow crée la vraie table en base au déploiement.
// =============================================================================

// On importe uniquement les types de colonnes dont on a besoin (règle du SDK).
// - Table : déclare une table.
// - StringColumn : texte court (comme String(100) en SQLAlchemy).
// - ChoiceColumn : liste déroulante à valeurs fixes (comme un Enum).
// - ReferenceColumn : clé étrangère vers une autre table (comme ForeignKey).
// - DateColumn : une date sans heure.
// - MultiLineTextColumn : texte long sur plusieurs lignes.
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, DateColumn, MultiLineTextColumn } from '@servicenow/sdk/core'

// Règle du SDK : le nom de la variable exportée DOIT être égal au nom de la table.
export const x_parc_info_materiel = Table({
    // Nom technique de la table. Il commence obligatoirement par le scope "x_parc_info_"
    // et ne dépasse pas 30 caractères.
    name: 'x_parc_info_materiel',
    // Libellé affiché dans l'interface (titre des listes et formulaires).
    label: 'Matériel',
    // display : la colonne utilisée quand un AUTRE enregistrement pointe vers celui-ci
    // (on verra "Dell Latitude 5440" au lieu d'un sys_id illisible).
    display: 'name',
    // audit : garde l'historique de chaque modification (qui a changé quoi et quand).
    audit: true,
    // autoNumber : numérotation automatique MAT0001000, MAT0001001, ...
    autoNumber: {
        // Préfixe du numéro.
        prefix: 'MAT',
        // Premier numéro utilisé.
        number: 1000,
        // Nombre de chiffres (complétés par des zéros à gauche).
        numberOfDigits: 7,
    },
    // schema : la liste des colonnes de la table (le cœur du modèle de données).
    schema: {
        // Numéro automatique. La valeur par défaut appelle une fonction système
        // ServiceNow qui prend le prochain numéro défini dans autoNumber.
        number: StringColumn({
            // Libellé de la colonne.
            label: 'Numéro',
            // "javascript:" = la valeur par défaut est calculée par un script côté serveur.
            default: 'javascript:global.getNextObjNumberPadded();',
            // Lecture seule dans le formulaire : personne ne le tape à la main.
            readOnly: true,
        }),
        // Nom du matériel, par exemple "Dell Latitude 5440".
        name: StringColumn({
            // Libellé de la colonne.
            label: 'Nom',
            // Obligatoire : impossible d'enregistrer sans nom.
            mandatory: true,
            // Taille maximale du texte.
            maxLength: 100,
        }),
        // Type de matériel : une liste déroulante.
        type: ChoiceColumn({
            // Libellé de la colonne.
            label: 'Type',
            // Obligatoire.
            mandatory: true,
            // Pas d'option vide "-- Aucun --" dans la liste.
            dropdown: 'dropdown_without_none',
            // Valeur proposée par défaut à la création.
            default: 'laptop',
            // choices : valeur technique (stockée en base) -> libellé affiché + ordre d'affichage.
            choices: {
                laptop: { label: 'PC portable', sequence: 10 },
                desktop: { label: 'PC fixe', sequence: 20 },
                monitor: { label: 'Écran', sequence: 30 },
            },
        }),
        // Numéro de série du constructeur.
        serial_number: StringColumn({
            // Libellé de la colonne.
            label: 'Numéro de série',
            // Obligatoire.
            mandatory: true,
            // unique : deux matériels ne peuvent pas avoir le même numéro de série
            // (comme unique=True en SQLAlchemy).
            unique: true,
            // Taille maximale.
            maxLength: 50,
        }),
        // Statut du matériel dans son cycle de vie.
        status: ChoiceColumn({
            // Libellé de la colonne.
            label: 'Statut',
            // Obligatoire.
            mandatory: true,
            // Pas d'option vide.
            dropdown: 'dropdown_without_none',
            // Un matériel neuf arrive "en stock".
            default: 'in_stock',
            // Les 4 statuts possibles.
            choices: {
                in_stock: { label: 'En stock', sequence: 10 },
                assigned: { label: 'Attribué', sequence: 20 },
                in_repair: { label: 'En réparation', sequence: 30 },
                retired: { label: 'Retiré', sequence: 40 },
            },
        }),
        // L'employé qui utilise le matériel : référence vers la table des
        // utilisateurs de ServiceNow (sys_user), c'est une clé étrangère.
        assigned_to: ReferenceColumn({
            // Libellé de la colonne.
            label: 'Attribué à',
            // Table ciblée par la référence.
            referenceTable: 'sys_user',
            // Si l'utilisateur est supprimé, on vide simplement ce champ
            // (équivalent de ondelete="SET NULL").
            cascadeRule: 'clear',
        }),
        // Date de l'attribution. Remplie automatiquement par une règle métier.
        assigned_on: DateColumn({
            // Libellé de la colonne.
            label: 'Attribué le',
            // Lecture seule : c'est le serveur qui la remplit.
            readOnly: true,
        }),
        // Date d'achat.
        purchase_date: DateColumn({ label: "Date d'achat" }),
        // Fin de la garantie constructeur.
        warranty_end: DateColumn({ label: 'Fin de garantie' }),
        // Remarques libres (état, accessoires fournis, etc.).
        notes: MultiLineTextColumn({ label: 'Notes', maxLength: 4000 }),
    },
})
