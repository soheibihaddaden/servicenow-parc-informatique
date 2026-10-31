// =============================================================================
// acls.now.ts : les règles d'accès (ACL = Access Control List).
// Une ACL dit : "pour faire telle OPÉRATION sur telle TABLE, il faut tel RÔLE".
// C'est l'équivalent des dépendances require_roles(...) de tes API FastAPI,
// mais appliqué par la plateforme à TOUS les accès (formulaires, listes, API REST).
// Règle du SDK : une ACL par opération (read, create, write, delete).
// Les administrateurs (rôle admin) passent toujours (adminOverrides vaut true par défaut).
// =============================================================================

// Acl : déclare une règle d'accès (table sys_security_acl).
import { Acl } from '@servicenow/sdk/core'
// Les deux rôles de l'application.
import { parcUser, parcManager } from './roles.now'

// -----------------------------------------------------------------------------
// Table Matériel
// -----------------------------------------------------------------------------
// LIRE le matériel : rôle lecteur (le gestionnaire l'a aussi, par héritage).
Acl({
    // Identifiant unique dans le code.
    $id: Now.ID['acl_materiel_read'],
    // "record" : l'ACL porte sur les enregistrements d'une table.
    type: 'record',
    // Table protégée.
    table: 'x_parc_info_materiel',
    // Opération autorisée.
    operation: 'read',
    // Rôle(s) requis : il suffit d'en avoir un.
    roles: [parcUser],
})
// CRÉER du matériel : gestionnaire uniquement.
Acl({ $id: Now.ID['acl_materiel_create'], type: 'record', table: 'x_parc_info_materiel', operation: 'create', roles: [parcManager] })
// MODIFIER du matériel (attribuer, envoyer en réparation...) : gestionnaire uniquement.
Acl({ $id: Now.ID['acl_materiel_write'], type: 'record', table: 'x_parc_info_materiel', operation: 'write', roles: [parcManager] })
// SUPPRIMER du matériel : gestionnaire uniquement.
Acl({ $id: Now.ID['acl_materiel_delete'], type: 'record', table: 'x_parc_info_materiel', operation: 'delete', roles: [parcManager] })

// -----------------------------------------------------------------------------
// Table Licence (même logique : lecture pour tous les rôles du parc,
// écriture réservée au gestionnaire)
// -----------------------------------------------------------------------------
// Lire les licences.
Acl({ $id: Now.ID['acl_licence_read'], type: 'record', table: 'x_parc_info_licence', operation: 'read', roles: [parcUser] })
// Créer une licence.
Acl({ $id: Now.ID['acl_licence_create'], type: 'record', table: 'x_parc_info_licence', operation: 'create', roles: [parcManager] })
// Modifier une licence.
Acl({ $id: Now.ID['acl_licence_write'], type: 'record', table: 'x_parc_info_licence', operation: 'write', roles: [parcManager] })
// Supprimer une licence.
Acl({ $id: Now.ID['acl_licence_delete'], type: 'record', table: 'x_parc_info_licence', operation: 'delete', roles: [parcManager] })

// -----------------------------------------------------------------------------
// Table Attribution de licence
// -----------------------------------------------------------------------------
// Lire les attributions.
Acl({ $id: Now.ID['acl_attribution_read'], type: 'record', table: 'x_parc_info_attribution', operation: 'read', roles: [parcUser] })
// Créer une attribution (donner une licence).
Acl({ $id: Now.ID['acl_attribution_create'], type: 'record', table: 'x_parc_info_attribution', operation: 'create', roles: [parcManager] })
// Modifier une attribution.
Acl({ $id: Now.ID['acl_attribution_write'], type: 'record', table: 'x_parc_info_attribution', operation: 'write', roles: [parcManager] })
// Supprimer une attribution (reprendre la licence, le poste se libère).
Acl({ $id: Now.ID['acl_attribution_delete'], type: 'record', table: 'x_parc_info_attribution', operation: 'delete', roles: [parcManager] })
