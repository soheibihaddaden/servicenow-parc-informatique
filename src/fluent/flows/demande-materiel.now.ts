// =============================================================================
// flows/demande-materiel.now.ts : le FLOW (Flow Designer) qui traite une
// "Demande de matériel" :
//   1. copie les réponses du formulaire sur la demande ;
//   2. demande l'APPROBATION du manager de l'employé ;
//   3. si c'est approuvé : crée une tâche pour le service informatique, attend
//      qu'elle soit terminée, puis clôture la demande ;
//   4. sinon : clôture la demande comme "incomplète".
// Un flow est DÉCLARATIF : on décrit les étapes, ServiceNow les exécute.
// Après le déploiement, tu le verras dessiné dans Flow Designer.
// =============================================================================

// Flow : déclare un flow. wfa : les briques (déclencheur, actions, logique).
// action : le catalogue des actions standard. trigger : les déclencheurs.
import { Flow, wfa, action, trigger } from '@servicenow/sdk/automation'
// L'article de catalogue, pour lire ses variables.
import { demandeMateriel } from '../catalog/demande-materiel.now'

// TemplateValue (utilisé plus bas) est global : pas besoin de l'importer.
export const flowDemandeMateriel = Flow(
    {
        // $id : DOIT correspondre au Now.ref('sys_hub_flow', 'flow_demande_materiel')
        // écrit dans l'article de catalogue.
        $id: Now.ID['flow_demande_materiel'],
        // Nom affiché dans Flow Designer.
        name: 'Parc - Demande de matériel',
        // Description.
        description: 'Approbation par le manager puis préparation du matériel demandé.',
        // Le flow s'exécute avec les droits système (il doit pouvoir créer des tâches).
        runAs: 'system',
    },
    // Le DÉCLENCHEUR : une demande du catalogue est soumise.
    wfa.trigger(
        // Déclencheur "Service Catalog" (lié à l'article qui référence ce flow).
        trigger.application.serviceCatalog,
        // Identifiant unique du déclencheur.
        { $id: Now.ID['flow_demande_materiel_trigger'] },
        // En arrière-plan : l'employé n'attend pas la fin du flow pour continuer.
        { run_flow_in: 'background' }
    ),
    // Le CORPS du flow. params.trigger contient les données du déclencheur,
    // notamment request_item : la demande (sc_req_item) qui vient d'être créée.
    (params) => {
        // Étape 1 : rendre les réponses du formulaire disponibles sur la demande.
        wfa.action(
            // Action standard "Get Catalog Variables".
            action.core.getCatalogVariables,
            // Identifiant unique de l'étape.
            { $id: Now.ID['flow_variables'] },
            {
                // La demande à compléter. wfa.dataPill = une "pilule de données" :
                // une valeur dynamique, ici la demande du déclencheur.
                requested_item: wfa.dataPill(params.trigger.request_item, 'reference'),
                // L'article qui sert de modèle.
                template_catalog_item: `${demandeMateriel}`,
                // Les variables à copier.
                catalog_variables: [
                    demandeMateriel.variables.type_materiel,
                    demandeMateriel.variables.justification,
                    demandeMateriel.variables.date_souhaitee,
                ],
            }
        )

        // Étape 2 : demander l'approbation du manager. Le flow ATTEND la réponse.
        // On garde le résultat dans une constante pour lire la décision ensuite.
        const approbation = wfa.action(
            // Action standard "Ask For Approval".
            action.core.askForApproval,
            // Identifiant unique de l'étape.
            { $id: Now.ID['flow_approbation_manager'] },
            {
                // L'enregistrement à approuver : la demande.
                record: wfa.dataPill(params.trigger.request_item, 'reference'),
                // Sa table.
                table: 'sc_req_item',
                // Le champ "Approbation" de la demande sera mis à jour (approuvé / refusé).
                approval_field: 'approval',
                // Motif affiché à l'approbateur (160 caractères maximum).
                approval_reason: 'Validation du manager pour une demande de matériel',
                // QUI doit approuver : construit avec wfa.approvalRules.
                approval_conditions: wfa.approvalRules({
                    // Les ensembles de règles sont reliés par "OU".
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            // Cet ensemble peut approuver ET refuser.
                            action: 'ApprovesRejects',
                            // Les règles internes sont reliées par "ET".
                            conditionType: 'AND',
                            rules: [
                                [
                                    {
                                        // "Any" : une seule réponse suffit.
                                        ruleType: 'Any',
                                        // L'approbateur : le manager de la personne pour qui on demande.
                                        // On "descend" les références : demande -> requested_for -> manager.
                                        users: [wfa.dataPill(params.trigger.request_item.requested_for.manager, 'reference')],
                                        // Aucun groupe approbateur.
                                        groups: [],
                                        // Pas d'approbateur ajouté à la main.
                                        manual: false,
                                    },
                                ],
                            ],
                        },
                    ],
                }),
                // Sans réponse sous 5 jours, la demande est refusée automatiquement
                // (sinon le flow pourrait attendre indéfiniment).
                due_date: wfa.approvalDueDate({
                    action: 'reject',
                    dateType: 'actual',
                    date: '{}',
                    duration: 5,
                    durationType: 'days',
                    daysSchedule: '',
                }),
            }
        )

        // Étape 3 : SI la demande est approuvée...
        wfa.flowLogic.if(
            {
                // Identifiant unique du bloc.
                $id: Now.ID['flow_si_approuve'],
                // Condition : l'état de l'approbation vaut "approved".
                // La pilule doit être dans un gabarit `${...}` pour s'insérer dans la condition.
                condition: `${wfa.dataPill(approbation.approval_state, 'choice')}=approved`,
            },
            () => {
                // ... on crée une tâche de catalogue pour le service informatique.
                wfa.action(
                    // Action standard "Create Catalog Task" (ses paramètres commencent par ah_).
                    action.core.createCatalogTask,
                    // Identifiant unique de l'étape.
                    { $id: Now.ID['flow_tache_preparation'] },
                    {
                        // La demande parente.
                        ah_requested_item: wfa.dataPill(params.trigger.request_item, 'reference'),
                        // Titre de la tâche.
                        ah_short_description: 'Préparer le matériel demandé et l\'attribuer dans le parc informatique',
                        // true : le flow attend que la tâche soit fermée avant de continuer.
                        ah_wait: true,
                        // On affiche aussi les réponses du formulaire sur la tâche.
                        template_catalog_item: `${demandeMateriel}`,
                        catalog_variables: [demandeMateriel.variables.type_materiel, demandeMateriel.variables.justification],
                    }
                )
                // ... puis, une fois la tâche terminée, on clôture la demande.
                wfa.action(
                    // Action standard "Update Record".
                    action.core.updateRecord,
                    // Identifiant unique de l'étape.
                    { $id: Now.ID['flow_cloture_ok'] },
                    {
                        // Table de l'enregistrement à modifier.
                        table_name: 'sc_req_item',
                        // L'enregistrement : la demande.
                        record: wfa.dataPill(params.trigger.request_item, 'reference'),
                        // Les champs à modifier : état 3 = "Closed Complete" (terminée).
                        values: TemplateValue({ state: '3' }),
                    }
                )
            }
        )
        // ... SINON (refusée ou délai dépassé) :
        wfa.flowLogic.else({ $id: Now.ID['flow_sinon_refuse'] }, () => {
            // On clôture la demande comme incomplète.
            wfa.action(action.core.updateRecord, { $id: Now.ID['flow_cloture_refus'] }, {
                // Table de la demande.
                table_name: 'sc_req_item',
                // La demande.
                record: wfa.dataPill(params.trigger.request_item, 'reference'),
                // État 4 = "Closed Incomplete" (clôturée sans être réalisée).
                values: TemplateValue({ state: '4' }),
            })
        })
    }
)
