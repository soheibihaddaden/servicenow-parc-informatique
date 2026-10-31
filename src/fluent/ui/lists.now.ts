// =============================================================================
// ui/lists.now.ts : les COLONNES affichées dans les listes (vue par défaut).
// Sans cela, ServiceNow afficherait des colonnes choisies au hasard.
// =============================================================================

// List : déclare les colonnes d'une liste. default_view : vue standard.
import { List, default_view } from '@servicenow/sdk/core'

// Liste du matériel : on voit d'un coup d'œil qui a quoi et dans quel état.
List({
    // Table de la liste.
    table: 'x_parc_info_materiel',
    // Vue par défaut.
    view: default_view,
    // Colonnes, dans l'ordre d'affichage de gauche à droite.
    columns: ['number', 'name', 'type', 'serial_number', 'status', 'assigned_to', 'warranty_end'],
})

// Liste des licences : on voit tout de suite celles qui sont presque pleines.
List({
    // Table de la liste.
    table: 'x_parc_info_licence',
    // Vue par défaut.
    view: default_view,
    // Colonnes affichées.
    columns: ['name', 'vendor', 'total_seats', 'used_seats', 'expiration_date'],
})

// Liste des attributions (aussi utilisée dans le formulaire Licence).
List({
    // Table de la liste.
    table: 'x_parc_info_attribution',
    // Vue par défaut.
    view: default_view,
    // Colonnes affichées.
    columns: ['licence', 'assigned_to', 'assigned_on'],
})
