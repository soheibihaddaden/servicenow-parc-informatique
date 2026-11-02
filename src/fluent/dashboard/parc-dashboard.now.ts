// =============================================================================
// dashboard/parc-dashboard.now.ts : le TABLEAU DE BORD du parc (Platform Analytics).
// Il lit les tables EN DIRECT : chaque attribution ou réparation le met à jour.
// La grille fait 48 colonnes de large : 12 = un quart, 16 = un tiers, 24 = la moitié.
// Pour l'ouvrir : All > Platform Analytics > Dashboards > "Parc informatique".
// =============================================================================

// Dashboard : déclare un tableau de bord (table par_dashboard).
import { Dashboard } from '@servicenow/sdk/core'
// Pas d'import de rôle ici : les permissions d'un tableau de bord attendent une
// RÉFÉRENCE d'enregistrement. Now.ref('sys_user_role', { name: 'x_parc_info.user' }) la fabrique
// en retrouvant le rôle par son nom (sa clé unique) au moment du build.

Dashboard({
    // Identifiant unique dans le code.
    $id: Now.ID['dashboard_parc'],
    // Nom affiché.
    name: 'Parc informatique',
    // Description.
    description: 'Vue d’ensemble du matériel et des licences.',
    // Qui peut voir / modifier le tableau de bord.
    permissions: [
        // Les lecteurs peuvent le consulter.
        { $id: Now.ID['dashboard_parc_perm_user'], role: Now.ref('sys_user_role', { name: 'x_parc_info.user' }), canRead: true },
        // Les gestionnaires peuvent aussi le modifier et le partager.
        { $id: Now.ID['dashboard_parc_perm_manager'], role: Now.ref('sys_user_role', { name: 'x_parc_info.manager' }), canRead: true, canWrite: true, canShare: true },
    ],
    // Les onglets du tableau de bord (un seul ici).
    tabs: [
        {
            // Identifiant de l'onglet.
            $id: Now.ID['dashboard_parc_tab'],
            // Nom de l'onglet.
            name: 'Vue d’ensemble',
            // Les widgets (blocs) de l'onglet.
            widgets: [
                // --- Ligne 1 : trois compteurs ---------------------------------
                {
                    // Identifiant du widget.
                    $id: Now.ID['widget_en_stock'],
                    // "single-score" : un seul grand nombre.
                    component: 'single-score',
                    // Taille : un tiers de la largeur (16/48), 7 unités de haut.
                    width: 16,
                    height: 7,
                    // Position : coin en haut à gauche.
                    position: { x: 0, y: 0 },
                    // Réglages du widget.
                    componentProps: {
                        // Titre affiché en haut du widget.
                        headerTitle: 'Matériel en stock',
                        // Source de données : la table Matériel filtrée sur "en stock".
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_parc_info_materiel', filterQuery: 'status=in_stock', id: 'ds_stock' }],
                        // Calcul : COUNT (nombre de lignes).
                        metrics: [{ dataSource: 'ds_stock', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        // Afficher "0" au lieu de "No score" quand il n'y a rien.
                        showZero: true,
                    },
                },
                {
                    // Compteur du matériel attribué.
                    $id: Now.ID['widget_attribue'],
                    component: 'single-score',
                    width: 16,
                    height: 7,
                    // Deuxième tiers : on décale de 16 colonnes.
                    position: { x: 16, y: 0 },
                    componentProps: {
                        headerTitle: 'Matériel attribué',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_parc_info_materiel', filterQuery: 'status=assigned', id: 'ds_attribue' }],
                        metrics: [{ dataSource: 'ds_attribue', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        showZero: true,
                    },
                },
                {
                    // Compteur du matériel en réparation.
                    $id: Now.ID['widget_reparation'],
                    component: 'single-score',
                    width: 16,
                    height: 7,
                    // Dernier tiers : décalage de 32 colonnes.
                    position: { x: 32, y: 0 },
                    componentProps: {
                        headerTitle: 'Matériel en réparation',
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_parc_info_materiel', filterQuery: 'status=in_repair', id: 'ds_reparation' }],
                        metrics: [{ dataSource: 'ds_reparation', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        showZero: true,
                    },
                },
                // --- Ligne 2 : deux graphiques --------------------------------
                {
                    // Anneau : répartition du matériel par statut.
                    $id: Now.ID['widget_par_statut'],
                    // "donut" : un graphique en anneau.
                    component: 'donut',
                    // La moitié gauche (24/48), 16 unités de haut.
                    width: 24,
                    height: 16,
                    // Sous les compteurs (qui font 7 de haut).
                    position: { x: 0, y: 7 },
                    componentProps: {
                        headerTitle: 'Matériel par statut',
                        // Toute la table Matériel (pas de filtre).
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_parc_info_materiel', filterQuery: '', id: 'ds_statut' }],
                        // Regroupement par statut (isChoice : c'est une liste de choix, on affiche les libellés).
                        groupBy: [{ groupBy: [{ dataSource: 'ds_statut', groupByField: 'status', isChoice: true }], maxNumberOfGroups: 'ALL' }],
                        // Une part = un COUNT.
                        metrics: [{ dataSource: 'ds_statut', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        // Afficher la légende.
                        showLegend: true,
                    },
                },
                {
                    // Barres : nombre de matériels par type (PC portable, PC fixe, écran).
                    $id: Now.ID['widget_par_type'],
                    // "vertical-bar" : barres verticales.
                    component: 'vertical-bar',
                    // La moitié droite.
                    width: 24,
                    height: 16,
                    position: { x: 24, y: 7 },
                    componentProps: {
                        headerTitle: 'Matériel par type',
                        // Le matériel retiré n'est plus dans le parc : on l'exclut (!= retired).
                        dataSources: [{ sourceType: 'table', tableOrViewName: 'x_parc_info_materiel', filterQuery: 'status!=retired', id: 'ds_type' }],
                        // Une barre par type (liste de choix, donc isChoice: true).
                        groupBy: [{ groupBy: [{ dataSource: 'ds_type', groupByField: 'type', isChoice: true }], maxNumberOfGroups: 'ALL' }],
                        // Hauteur de la barre : COUNT.
                        metrics: [{ dataSource: 'ds_type', aggregateFunction: 'COUNT', axisId: 'primary' }],
                        // Afficher la valeur sur chaque barre.
                        showDataLabels: true,
                    },
                },
            ],
        },
    ],
})
