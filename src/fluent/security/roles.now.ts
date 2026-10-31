// =============================================================================
// roles.now.ts : les RÔLES de l'application.
// Sur ServiceNow, un rôle est une "étiquette" qu'on donne à un utilisateur.
// Les ACL (règles d'accès, voir acls.now.ts) et les menus vérifient ces rôles
// pour savoir ce que la personne a le droit de voir ou de modifier.
// =============================================================================

// On importe la fonction Role du SDK ServiceNow (le "langage Fluent").
// Chaque appel à Role(...) deviendra un enregistrement dans la table sys_user_role.
import { Role } from '@servicenow/sdk/core'

// Rôle "lecteur" : il peut CONSULTER le parc (matériel, licences) sans rien modifier.
// "export" permet aux autres fichiers (ACL, menu, tests) d'importer ce rôle.
export const parcUser = Role({
    // $id : identifiant unique DANS LE CODE. Le SDK le transforme en sys_id stable
    // (l'identifiant interne ServiceNow), sauvegardé dans src/fluent/generated/keys.ts.
    $id: Now.ID['role_parc_user'],
    // name : nom réel du rôle sur l'instance. Il DOIT commencer par le scope de
    // l'application ("x_parc_info") suivi d'un point.
    name: 'x_parc_info.user',
    // description : texte affiché aux administrateurs dans la liste des rôles.
    description: 'Lecteur du parc informatique : consulte le matériel et les licences.',
})

// Rôle "gestionnaire" : il peut créer, modifier et supprimer.
export const parcManager = Role({
    // Identifiant unique dans le code, comme ci-dessus.
    $id: Now.ID['role_parc_manager'],
    // Nom du rôle sur l'instance.
    name: 'x_parc_info.manager',
    // Description pour les administrateurs.
    description: 'Gestionnaire du parc informatique : crée, attribue et retire le matériel et les licences.',
    // containsRoles : un gestionnaire possède AUTOMATIQUEMENT le rôle lecteur.
    // Inutile donc de lui donner les deux rôles à la main (héritage de rôles).
    containsRoles: [parcUser],
})
