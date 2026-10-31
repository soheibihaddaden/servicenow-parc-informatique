// =============================================================================
// navigation/menu.now.ts : le MENU de l'application dans le navigateur de
// gauche de ServiceNow ("All" > "Parc informatique").
// Il faut deux choses : un menu (ApplicationMenu) et des modules (les liens
// cliquables), qui sont des enregistrements de la table sys_app_module.
// =============================================================================

// ApplicationMenu : l'entrée principale du menu.
// Record : crée n'importe quel enregistrement dans n'importe quelle table.
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
// Le rôle lecteur, pour n'afficher le menu qu'aux personnes concernées.
import { parcUser } from '../security/roles.now'

// L'entrée "Parc informatique" du menu.
export const menuParc = ApplicationMenu({
    // Identifiant unique dans le code.
    $id: Now.ID['menu_parc'],
    // Titre affiché.
    title: 'Parc informatique',
    // Info-bulle au survol.
    hint: 'Matériel, licences et attributions',
    // Description pour les administrateurs.
    description: 'Gestion du parc informatique : PC, écrans et licences logicielles.',
    // Visible pour le rôle lecteur (donc aussi pour le gestionnaire, qui le contient).
    roles: [parcUser],
    // Le menu est actif.
    active: true,
})

// Séparateur "Matériel" : un titre de groupe dans le menu.
Record({
    // Identifiant unique dans le code.
    $id: Now.ID['module_sep_materiel'],
    // Table des modules de menu.
    table: 'sys_app_module',
    // Les valeurs des champs de l'enregistrement.
    data: {
        // Texte affiché.
        title: 'Matériel',
        // Menu parent : on passe directement la variable (même application).
        application: menuParc,
        // SEPARATOR : un intertitre, pas un lien.
        link_type: 'SEPARATOR',
        // Position dans le menu (plus petit = plus haut, par pas de 100).
        order: 100,
        // Les modules sont inactifs par défaut : il faut l'activer.
        active: true,
    },
})

// Lien "Tout le matériel" : la liste complète.
Record({
    $id: Now.ID['module_materiel_all'],
    table: 'sys_app_module',
    data: {
        // Texte affiché.
        title: 'Tout le matériel',
        // Menu parent.
        application: menuParc,
        // LIST : ouvre la liste des enregistrements d'une table.
        link_type: 'LIST',
        // La table à afficher.
        name: 'x_parc_info_materiel',
        // Rôles requis : pour sys_app_module, ce sont des NOMS de rôles (texte).
        roles: ['x_parc_info.user'],
        // Position.
        order: 200,
        // Actif.
        active: true,
    },
})

// Lien "En stock" : la liste filtrée sur le statut.
Record({
    $id: Now.ID['module_materiel_stock'],
    table: 'sys_app_module',
    data: {
        title: 'En stock',
        application: menuParc,
        link_type: 'LIST',
        name: 'x_parc_info_materiel',
        // filter : requête encodée appliquée à l'ouverture de la liste.
        filter: 'status=in_stock',
        roles: ['x_parc_info.user'],
        order: 300,
        active: true,
    },
})

// Lien "En réparation".
Record({
    $id: Now.ID['module_materiel_reparation'],
    table: 'sys_app_module',
    data: {
        title: 'En réparation',
        application: menuParc,
        link_type: 'LIST',
        name: 'x_parc_info_materiel',
        // Filtre sur le statut "en réparation".
        filter: 'status=in_repair',
        roles: ['x_parc_info.user'],
        order: 400,
        active: true,
    },
})

// Lien "Nouveau matériel" : ouvre directement un formulaire vide.
Record({
    $id: Now.ID['module_materiel_new'],
    table: 'sys_app_module',
    data: {
        title: 'Nouveau matériel',
        application: menuParc,
        // NEW : formulaire de création.
        link_type: 'NEW',
        name: 'x_parc_info_materiel',
        // Réservé au gestionnaire (le seul qui peut créer).
        roles: ['x_parc_info.manager'],
        order: 500,
        active: true,
    },
})

// Séparateur "Licences".
Record({
    $id: Now.ID['module_sep_licences'],
    table: 'sys_app_module',
    data: {
        title: 'Licences',
        application: menuParc,
        link_type: 'SEPARATOR',
        order: 600,
        active: true,
    },
})

// Lien "Toutes les licences".
Record({
    $id: Now.ID['module_licences_all'],
    table: 'sys_app_module',
    data: {
        title: 'Toutes les licences',
        application: menuParc,
        link_type: 'LIST',
        name: 'x_parc_info_licence',
        roles: ['x_parc_info.user'],
        order: 700,
        active: true,
    },
})

// Lien "Attributions de licences".
Record({
    $id: Now.ID['module_attributions'],
    table: 'sys_app_module',
    data: {
        title: 'Attributions de licences',
        application: menuParc,
        link_type: 'LIST',
        name: 'x_parc_info_attribution',
        roles: ['x_parc_info.user'],
        order: 800,
        active: true,
    },
})
