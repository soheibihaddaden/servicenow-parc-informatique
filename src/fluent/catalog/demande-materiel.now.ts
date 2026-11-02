// =============================================================================
// catalog/demande-materiel.now.ts : l'article de CATALOGUE "Demande de matériel".
// Le catalogue de services (Service Catalog), c'est la "boutique" interne de
// ServiceNow : un employé remplit un petit formulaire, valide, et cela crée une
// demande (table sc_req_item, "RITM") que le flow d'approbation prend en charge.
// =============================================================================

// CatalogItem : déclare un article du catalogue.
// SelectBoxVariable : une question à choix unique (liste déroulante).
// MultiLineTextVariable : une question à réponse longue.
// DateVariable : une question dont la réponse est une date.
import { CatalogItem, SelectBoxVariable, MultiLineTextVariable, DateVariable } from '@servicenow/sdk/core'

// sys_id du catalogue standard "Service Catalog", présent sur toutes les instances.
// Vérifiable avec : now-sdk query sc_catalog -q 'title=Service Catalog' -f 'sys_id,title'
const SERVICE_CATALOG = 'e0d08b13c3330100c8b837659bba8fb4'
// sys_id de la catégorie standard "Hardware" (Matériel) de ce catalogue.
// Vérifiable avec : now-sdk query sc_category -q 'title=Hardware' -f 'sys_id,title'
const CATEGORIE_HARDWARE = 'd258b953c611227a0146101fb1be7c31'

// On exporte l'article : le flow l'importe pour lire ses variables.
export const demandeMateriel = CatalogItem({
    // Identifiant unique dans le code.
    $id: Now.ID['cat_demande_materiel'],
    // Nom affiché dans le catalogue.
    name: 'Demande de matériel',
    // Résumé affiché dans la liste des articles.
    shortDescription: 'Demander un PC portable, un PC fixe ou un écran',
    // Texte affiché sur la page de l'article.
    description: 'Votre demande sera envoyée à votre manager pour validation, puis préparée par le service informatique.',
    // Catalogue(s) où l'article apparaît.
    catalogs: [SERVICE_CATALOG],
    // Catégorie(s) dans ce catalogue.
    categories: [CATEGORIE_HARDWARE],
    // Le flow qui traite la demande. Now.ref évite un import circulaire :
    // le flow importe déjà cet article, donc l'article le désigne seulement par son $id.
    flow: Now.ref('sys_hub_flow', 'flow_demande_materiel'),
    // Délai de livraison indicatif affiché à l'employé.
    deliveryTime: { days: 3, hours: 0 },
    // Pas de prix : c'est du matériel interne.
    omitPrice: true,
    // Une seule unité par demande : on masque le sélecteur de quantité.
    hideQuantitySelector: true,
    // Le bouton s'appelle "Demander" plutôt que "Commander".
    requestMethod: 'request',
    // Visible dans l'interface classique et sur mobile.
    availability: 'both',
    // Les questions posées à l'employé (les "variables" du catalogue).
    variables: {
        // Question 1 : quel type de matériel ? (noms de variables en snake_case)
        type_materiel: SelectBoxVariable({
            // Texte de la question.
            question: 'Type de matériel',
            // Les réponses possibles : mêmes valeurs techniques que la table Matériel.
            choices: {
                laptop: { label: 'PC portable', sequence: 1 },
                desktop: { label: 'PC fixe', sequence: 2 },
                monitor: { label: 'Écran', sequence: 3 },
            },
            // Réponse obligatoire.
            mandatory: true,
            // Position de la question (par pas de 100).
            order: 100,
        }),
        // Question 2 : pourquoi ?
        justification: MultiLineTextVariable({
            // Texte de la question.
            question: 'Justification',
            // Aide affichée sous le champ.
            helpText: 'Exemple : arrivée d\'un nouvel employé, PC actuel en panne, deuxième écran pour le télétravail.',
            // Réponse obligatoire.
            mandatory: true,
            // Position.
            order: 200,
        }),
        // Question 3 : pour quand ? (facultative)
        date_souhaitee: DateVariable({
            // Texte de la question.
            question: 'Date souhaitée',
            // Position.
            order: 300,
        }),
    },
})
