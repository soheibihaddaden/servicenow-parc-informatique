// =============================================================================
// tests/licence.test.now.ts : tests automatisés (ATF) des règles des licences.
// =============================================================================

// Test : déclare un test ATF.
import { Test } from '@servicenow/sdk/core'
// Éléments globaux du SDK.
import '@servicenow/sdk/global'
// Rôle utilisé pour les tests.
import { parcManager } from '../security/roles.now'

Test(
    {
        // Identifiant unique du test.
        $id: Now.ID['test_licence_postes'],
        // Nom du test.
        name: 'Parc - Postes de licence contrôlés',
        // Ce que vérifie le test et comment.
        description:
            'Crée une licence à 1 poste : la 1re attribution passe et "Postes utilisés" vaut 1, une attribution de trop est refusée ; à 2 postes, un doublon (même utilisateur) est refusé, le collègue passe, et redescendre à 1 poste est refusé (2 utilisés).',
        // Échec si erreur serveur.
        failOnServerError: true,
    },
    (atf) => {
        // Gestionnaire de test (on emprunte son identité).
        const gestionnaire = atf.server.createUser({
            $id: Now.ID['test_lic_user1'],
            firstName: 'Test',
            lastName: 'Licence',
            roles: [parcManager],
        })
        // Un deuxième utilisateur, SANS emprunter son identité (on reste gestionnaire).
        const collegue = atf.server.createUser({
            $id: Now.ID['test_lic_user2'],
            firstName: 'Test',
            lastName: 'Collègue',
            impersonate: false,
        })

        // Une licence avec un seul poste.
        const licence = atf.server.recordInsert({
            $id: Now.ID['test_lic_insert'],
            table: 'x_parc_info_licence',
            fieldValues: { name: 'Logiciel de test ATF', vendor: 'ATF', total_seats: 1 },
            assert: 'record_successfully_inserted',
        })

        // 1re attribution : il reste un poste, elle doit passer.
        atf.server.recordInsert({
            $id: Now.ID['test_lic_attrib_ok'],
            table: 'x_parc_info_attribution',
            fieldValues: { licence: licence.record_id, assigned_to: gestionnaire.user },
            assert: 'record_successfully_inserted',
        })

        // Le compteur de la licence doit valoir 1 (règle "Recalculer postes utilisés").
        atf.server.recordValidation({
            $id: Now.ID['test_lic_compteur'],
            table: 'x_parc_info_licence',
            recordId: licence.record_id,
            fieldValues: 'used_seats=1',
            assert: 'record_validated',
        })

        // 2e attribution pour un autre utilisateur : plus de poste libre -> refusée.
        atf.server.recordInsert({
            $id: Now.ID['test_lic_attrib_pleine'],
            table: 'x_parc_info_attribution',
            fieldValues: { licence: licence.record_id, assigned_to: collegue.user },
            assert: 'record_not_inserted',
        })

        // On passe à 2 postes achetés : accepté (il y en a 1 d'utilisé).
        atf.server.recordUpdate({
            $id: Now.ID['test_lic_hausse'],
            table: 'x_parc_info_licence',
            recordId: licence.record_id,
            fieldValues: { total_seats: 2 },
            assert: 'record_successfully_updated',
        })

        // Doublon : le gestionnaire a déjà la licence -> refusé, alors qu'il reste un poste libre.
        atf.server.recordInsert({
            $id: Now.ID['test_lic_doublon'],
            table: 'x_parc_info_attribution',
            fieldValues: { licence: licence.record_id, assigned_to: gestionnaire.user },
            assert: 'record_not_inserted',
        })

        // Le collègue peut maintenant recevoir la licence (2e poste).
        atf.server.recordInsert({
            $id: Now.ID['test_lic_attrib_collegue'],
            table: 'x_parc_info_attribution',
            fieldValues: { licence: licence.record_id, assigned_to: collegue.user },
            assert: 'record_successfully_inserted',
        })

        // Redescendre à 1 poste alors que 2 sont attribués -> refusé par la règle
        // "Vérifier postes achetés" (1 respecte le minimum de la colonne : c'est bien la règle qui bloque).
        atf.server.recordUpdate({
            $id: Now.ID['test_lic_baisse'],
            table: 'x_parc_info_licence',
            recordId: licence.record_id,
            fieldValues: { total_seats: 1 },
            assert: 'record_not_updated',
        })

        // État final en base : toujours 2 postes achetés, 2 utilisés.
        atf.server.recordValidation({
            $id: Now.ID['test_lic_final'],
            table: 'x_parc_info_licence',
            recordId: licence.record_id,
            fieldValues: 'total_seats=2^used_seats=2',
            assert: 'record_validated',
        })
    }
)
