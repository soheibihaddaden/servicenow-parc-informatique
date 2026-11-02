// =============================================================================
// demo/demo-data.now.ts : des DONNÉES DE DÉMONSTRATION pour tester l'application
// juste après l'installation (5 matériels et 3 licences).
// $meta.installMethod = 'demo' : ces enregistrements ne sont chargés que si on
// coche "Load demo data" à l'installation. Ils ne polluent jamais une vraie instance.
// Attention : au chargement de données, les valeurs par défaut et les règles
// métier ne s'appliquent pas, donc on remplit nous-mêmes tous les champs
// (numéro, statut, postes utilisés) de façon cohérente.
// =============================================================================

// Record : crée un enregistrement dans une table.
import { Record } from '@servicenow/sdk/core'

// --- Matériel ---------------------------------------------------------------

// PC portable neuf, en stock.
Record({
    // Identifiant unique dans le code.
    $id: Now.ID['demo_materiel_1'],
    // Chargé uniquement avec les données de démo.
    $meta: { installMethod: 'demo' },
    // Table cible.
    table: 'x_parc_info_materiel',
    // Valeurs des champs (valeurs techniques pour les listes de choix).
    data: {
        number: 'MAT0000001',
        name: 'Dell Latitude 5440',
        type: 'laptop',
        serial_number: 'DL5440-0001',
        status: 'in_stock',
        purchase_date: '2026-01-15',
        warranty_end: '2029-01-15',
    },
})

// Deuxième PC portable, en stock.
Record({
    $id: Now.ID['demo_materiel_2'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_materiel',
    data: {
        number: 'MAT0000002',
        name: 'Lenovo ThinkPad T14',
        type: 'laptop',
        serial_number: 'LNV-T14-0002',
        status: 'in_stock',
        purchase_date: '2026-03-02',
        warranty_end: '2029-03-02',
    },
})

// PC fixe en réparation : sert à tester la règle "attribution interdite".
Record({
    $id: Now.ID['demo_materiel_3'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_materiel',
    data: {
        number: 'MAT0000003',
        name: 'HP EliteDesk 800 G9',
        type: 'desktop',
        serial_number: 'HP800-0003',
        status: 'in_repair',
        purchase_date: '2025-09-10',
        warranty_end: '2028-09-10',
        notes: 'Ventilateur bruyant, envoyé au SAV du constructeur.',
    },
})

// Écran en stock.
Record({
    $id: Now.ID['demo_materiel_4'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_materiel',
    data: {
        number: 'MAT0000004',
        name: 'Dell P2423D 24 pouces',
        type: 'monitor',
        serial_number: 'DLP24-0004',
        status: 'in_stock',
        purchase_date: '2026-02-20',
        warranty_end: '2029-02-20',
    },
})

// Écran retiré du parc (dalle cassée).
Record({
    $id: Now.ID['demo_materiel_5'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_materiel',
    data: {
        number: 'MAT0000005',
        name: 'Dell P2423D 24 pouces',
        type: 'monitor',
        serial_number: 'DLP24-0005',
        status: 'retired',
        purchase_date: '2023-05-04',
        warranty_end: '2026-05-04',
        notes: 'Dalle cassée, hors garantie : retiré du parc.',
    },
})

// --- Licences ---------------------------------------------------------------

// Licence avec beaucoup de postes.
Record({
    $id: Now.ID['demo_licence_1'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_licence',
    data: {
        name: 'Microsoft 365 E3',
        vendor: 'Microsoft',
        total_seats: 10,
        // Aucune attribution de démo : 0 poste utilisé.
        used_seats: 0,
        expiration_date: '2027-06-30',
    },
})

// Licence avec peu de postes.
Record({
    $id: Now.ID['demo_licence_2'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_licence',
    data: {
        name: 'Adobe Acrobat Pro',
        vendor: 'Adobe',
        total_seats: 3,
        used_seats: 0,
        expiration_date: '2027-03-31',
    },
})

// Licence à 2 postes : idéale pour tester l'alerte "plus de poste libre".
Record({
    $id: Now.ID['demo_licence_3'],
    $meta: { installMethod: 'demo' },
    table: 'x_parc_info_licence',
    data: {
        name: 'JetBrains IntelliJ IDEA Ultimate',
        vendor: 'JetBrains',
        total_seats: 2,
        used_seats: 0,
        expiration_date: '2027-01-31',
    },
})
