// =============================================================================
// tests/materiel.test.now.ts : TESTS AUTOMATISÉS (ATF = Automated Test Framework)
// des règles du matériel. C'est l'équivalent de tes tests PyTest :
//   - on prépare des données,
//   - on fait une action,
//   - on vérifie le résultat (assert).
// Les tests se lancent SUR l'instance : menu "Automated Test Framework" >
// "Tests" > ouvrir le test > "Run Test". Les données créées sont supprimées
// automatiquement à la fin (comme le rollback de tes fixtures PyTest).
// =============================================================================

// Test : déclare un test ATF.
import { Test } from '@servicenow/sdk/core'
// Rend disponibles les éléments globaux du SDK (Now.ID...).
import '@servicenow/sdk/global'
// On teste avec le rôle gestionnaire, jamais en administrateur.
import { parcManager } from '../security/roles.now'

// -----------------------------------------------------------------------------
// Test 1 : un matériel en réparation ne peut pas être attribué.
// -----------------------------------------------------------------------------
Test(
    {
        // Identifiant unique du test.
        $id: Now.ID['test_materiel_reparation'],
        // Nom affiché dans la liste des tests.
        name: 'Parc - Attribution interdite pour un matériel en réparation',
        // Ce que vérifie le test et comment (règle de rédaction ATF).
        description:
            'Vérifie la règle "Bloquer attribution matériel indisponible" : la création d\'un matériel en réparation déjà attribué est refusée, puis l\'attribution d\'un matériel en réparation existant est refusée et il reste sans utilisateur.',
        // Le test échoue si une erreur serveur se produit.
        failOnServerError: true,
    },
    // atf donne accès à toutes les étapes de test. Elles s'exécutent dans l'ordre.
    (atf) => {
        // Étape 1 : créer un utilisateur de test gestionnaire et se connecter en tant que lui
        // (createUser "emprunte" son identité par défaut).
        const gestionnaire = atf.server.createUser({
            $id: Now.ID['test_rep_user'],
            firstName: 'Test',
            lastName: 'Gestionnaire',
            roles: [parcManager],
        })

        // Étape 2 (cas "création") : créer un matériel en réparation ET déjà attribué -> refusé.
        atf.server.recordInsert({
            $id: Now.ID['test_rep_insert_refuse'],
            table: 'x_parc_info_materiel',
            fieldValues: {
                name: 'PC test réparation (création)',
                type: 'laptop',
                serial_number: 'ATF-REP-000',
                status: 'in_repair',
                assigned_to: gestionnaire.user,
            },
            // On S'ATTEND à ce que l'insertion échoue.
            assert: 'record_not_inserted',
        })

        // Étape 3 : créer un matériel en réparation, sans utilisateur -> accepté.
        const materiel = atf.server.recordInsert({
            $id: Now.ID['test_rep_insert'],
            table: 'x_parc_info_materiel',
            fieldValues: {
                name: 'PC test réparation',
                type: 'laptop',
                serial_number: 'ATF-REP-001',
                status: 'in_repair',
            },
            assert: 'record_successfully_inserted',
        })

        // Étape 4 (cas "modification") : essayer de l'attribuer -> la mise à jour doit échouer.
        atf.server.recordUpdate({
            $id: Now.ID['test_rep_update'],
            table: 'x_parc_info_materiel',
            // record_id : sortie de l'étape 3 (le sys_id du matériel créé).
            recordId: materiel.record_id,
            fieldValues: { assigned_to: gestionnaire.user },
            assert: 'record_not_updated',
        })

        // Étape 5 : vérifier en base qu'il est toujours en réparation et sans utilisateur.
        atf.server.recordValidation({
            $id: Now.ID['test_rep_validation'],
            table: 'x_parc_info_materiel',
            recordId: materiel.record_id,
            // Requête encodée : statut = in_repair ET assigned_to vide.
            fieldValues: 'status=in_repair^assigned_toISEMPTY',
            assert: 'record_validated',
        })
    }
)

// -----------------------------------------------------------------------------
// Test 2 : attribuer puis désattribuer met le statut à jour automatiquement.
// -----------------------------------------------------------------------------
Test(
    {
        $id: Now.ID['test_materiel_synchro'],
        name: 'Parc - Statut synchronisé avec "Attribué à"',
        description:
            'Vérifie la règle "Synchroniser statut et attribution" : remplir "Attribué à" sur un matériel en stock le passe en "Attribué" avec une date, le vider le remet "En stock" sans date, et créer un matériel déjà attribué le met directement en "Attribué".',
        failOnServerError: true,
    },
    (atf) => {
        // Utilisateur gestionnaire de test (emprunt d'identité).
        const gestionnaire = atf.server.createUser({
            $id: Now.ID['test_sync_user'],
            firstName: 'Test',
            lastName: 'Synchro',
            roles: [parcManager],
        })

        // Un matériel en stock.
        const materiel = atf.server.recordInsert({
            $id: Now.ID['test_sync_insert'],
            table: 'x_parc_info_materiel',
            fieldValues: { name: 'Écran test', type: 'monitor', serial_number: 'ATF-SYNC-001', status: 'in_stock' },
            assert: 'record_successfully_inserted',
        })

        // On l'attribue au gestionnaire.
        atf.server.recordUpdate({
            $id: Now.ID['test_sync_attribuer'],
            table: 'x_parc_info_materiel',
            recordId: materiel.record_id,
            fieldValues: { assigned_to: gestionnaire.user },
            assert: 'record_successfully_updated',
        })

        // Le statut doit être "assigned" et la date d'attribution remplie.
        atf.server.recordValidation({
            $id: Now.ID['test_sync_verif_attribue'],
            table: 'x_parc_info_materiel',
            recordId: materiel.record_id,
            fieldValues: 'status=assigned^assigned_onISNOTEMPTY',
            assert: 'record_validated',
        })

        // On vide "Attribué à".
        atf.server.recordUpdate({
            $id: Now.ID['test_sync_desattribuer'],
            table: 'x_parc_info_materiel',
            recordId: materiel.record_id,
            fieldValues: { assigned_to: '' },
            assert: 'record_successfully_updated',
        })

        // Retour "En stock", date vidée.
        atf.server.recordValidation({
            $id: Now.ID['test_sync_verif_stock'],
            table: 'x_parc_info_materiel',
            recordId: materiel.record_id,
            fieldValues: 'status=in_stock^assigned_toISEMPTY^assigned_onISEMPTY',
            assert: 'record_validated',
        })

        // Cas "création" : un matériel créé directement avec un utilisateur.
        const materielAttribue = atf.server.recordInsert({
            $id: Now.ID['test_sync_insert_attribue'],
            table: 'x_parc_info_materiel',
            fieldValues: { name: 'PC test attribué', type: 'laptop', serial_number: 'ATF-SYNC-002', assigned_to: gestionnaire.user },
            assert: 'record_successfully_inserted',
        })

        // Il doit être "Attribué" dès sa création.
        atf.server.recordValidation({
            $id: Now.ID['test_sync_verif_insert'],
            table: 'x_parc_info_materiel',
            recordId: materielAttribue.record_id,
            fieldValues: 'status=assigned^assigned_onISNOTEMPTY',
            assert: 'record_validated',
        })
    }
)
