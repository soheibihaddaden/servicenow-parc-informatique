// =============================================================================
// materiel-attribue-a.client.js : script CLIENT (exécuté dans le NAVIGATEUR).
// Il réagit tout de suite quand on change "Attribué à" dans le formulaire
// Matériel, sans attendre l'enregistrement. C'est du confort pour l'utilisateur :
// la vraie protection reste la règle métier côté serveur.
// Règle du SDK : un script client est du JavaScript simple (pas d'import).
// =============================================================================

// ServiceNow appelle onChange à chaque modification du champ surveillé.
// - control  : l'élément HTML du champ (rarement utilisé).
// - oldValue : la valeur au chargement du formulaire.
// - newValue : la nouvelle valeur choisie.
// - isLoading : vrai pendant le chargement du formulaire.
// - isTemplate : vrai si la valeur vient d'un modèle.
function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    // Pendant le chargement du formulaire, on ne fait rien (règle du SDK).
    if (isLoading) {
        return;
    }

    // g_form : l'objet qui pilote le formulaire côté navigateur.
    // On lit le statut actuel (valeur technique).
    var statut = g_form.getValue('status');

    // On efface un éventuel ancien message sous le champ.
    g_form.hideFieldMsg('assigned_to', true);

    // Cas 1 : on vient de VIDER le champ.
    if (newValue === '') {
        // Si le matériel était attribué, il repart en stock.
        if (statut === 'assigned') {
            g_form.setValue('status', 'in_stock');
        }
        // Rien d'autre à faire.
        return;
    }

    // Cas 2 : on choisit un utilisateur alors que le matériel est indisponible.
    if (statut === 'in_repair' || statut === 'retired') {
        // On remet le champ à vide...
        g_form.clearValue('assigned_to');
        // ... et on affiche un message d'erreur rouge sous le champ.
        g_form.showFieldMsg('assigned_to', 'Ce matériel est en réparation ou retiré : il ne peut pas être attribué.', 'error');
        // Fin.
        return;
    }

    // Cas 3 : attribution normale, le statut passe à "Attribué".
    g_form.setValue('status', 'assigned');
}
