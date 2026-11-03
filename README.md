# Parc informatique sur ServiceNow

Application ServiceNow de **gestion de parc informatique** : PC portables, PC fixes, écrans et licences logicielles, attribués aux employés.
Tout est écrit **en code** avec le [ServiceNow SDK](https://www.npmjs.com/package/@servicenow/sdk) (langage *Fluent*, TypeScript) et versionné sur GitHub, au lieu d'être cliqué dans l'interface.

Postes visés : **développeur ServiceNow**, **consultant ITSM**.

## Fonctionnalités

| Domaine | Ce que fait l'application |
| --- | --- |
| **Matériel** | Table `Matériel` avec numérotation automatique (`MAT0001000`…), type, numéro de série unique, statut (*en stock*, *attribué*, *en réparation*, *retiré*), utilisateur, dates d'achat et de garantie. |
| **Licences** | Table `Licence` (postes achetés / postes utilisés) et table `Attribution de licence` (qui utilise quelle licence). |
| **Règles métier** (serveur) | Interdit d'attribuer un matériel en réparation ou retiré. Met le statut à jour tout seul quand on attribue ou reprend un matériel. Refuse une attribution de licence quand il n'y a plus de poste libre ou si l'utilisateur l'a déjà. Recalcule les postes utilisés et prévient quand une licence est pleine. Interdit de baisser les postes achetés sous le nombre utilisé. |
| **Formulaire** (navigateur) | Script client : réaction immédiate quand on change « Attribué à ». UI Policies : utilisateur obligatoire si le statut est *attribué*, champs clés en lecture seule si le matériel est *retiré*. |
| **Catalogue de services** | Article « Demande de matériel » (type, justification, date souhaitée) pour les employés. |
| **Flow Designer** | Approbation par le **manager** du demandeur (refus automatique sous 5 jours sans réponse), puis tâche de préparation pour le service informatique, puis clôture de la demande. |
| **Sécurité** | Rôles `x_parc_info.user` (lecture) et `x_parc_info.manager` (gestion, contient le rôle lecteur) ; 12 ACL (lecture / création / modification / suppression sur chaque table). |
| **Navigation** | Menu « Parc informatique » : tout le matériel, en stock, en réparation, nouveau matériel, licences, attributions. |
| **Tableau de bord** | Compteurs (en stock, attribué, en réparation), anneau par statut, barres par type. |
| **Tests automatisés (ATF)** | 3 tests qui couvrent toutes les règles métier (cas acceptés **et** refusés). |
| **Données de démo** | 5 matériels et 3 licences chargés à l'installation. |

## Arborescence

```
src/
├── fluent/                         # Les métadonnées ServiceNow, écrites en Fluent (*.now.ts)
│   ├── tables/                     #   materiel.now.ts, licence.now.ts (Licence + Attribution)
│   ├── security/                   #   roles.now.ts, acls.now.ts
│   ├── business-rules/             #   QUAND exécuter les règles métier
│   ├── ui/                         #   formulaires, listes, script client et UI Policies
│   ├── navigation/                 #   menu de l'application
│   ├── catalog/                    #   article « Demande de matériel »
│   ├── flows/                      #   flow d'approbation par le manager
│   ├── dashboard/                  #   tableau de bord
│   ├── demo/                       #   données de démonstration
│   ├── tests/                      #   tests automatisés ATF
│   └── generated/keys.ts           #   généré : relie chaque Now.ID à un sys_id stable (à versionner)
├── server/                         # Le CODE des règles métier (TypeScript, exécuté sur l'instance)
│   ├── materiel-rules.ts
│   └── licence-rules.ts
└── client/                         # Le code exécuté dans le navigateur
    └── materiel-attribue-a.client.js
now.config.json                     # scope (x_parc_info), nom et identifiant de l'application
package.json                        # scripts npm et version du SDK
```

Chaque fichier est commenté ligne par ligne en français.

## Ce qui change par rapport aux API FastAPI

| Dans les API FastAPI | Sur ServiceNow |
| --- | --- |
| Modèle SQLAlchemy (`class Product(Base)`) | `Table({ name, schema: { ... } })` : la plateforme crée la table au déploiement |
| `String`, `Integer`, `Enum`, `ForeignKey` | `StringColumn`, `IntegerColumn`, `ChoiceColumn`, `ReferenceColumn` |
| `ondelete="SET NULL"` / `"CASCADE"` | `cascadeRule: 'clear'` / `'cascade'` |
| Vérifications dans la route avant `db.commit()` | **Business Rule** `before` + `current.setAbortAction(true)` : s'applique partout (formulaire, import, API REST, flow) |
| `HTTPException(409, "...")` | `gs.addErrorMessage("...")` + annulation |
| `db.get(Model, id)` / `select(...)` | `new GlideRecord('table')`, `gr.get(sysId)`, `gr.addQuery(...)`, `gr.query()` |
| `func.count()` | `GlideAggregate` + `addAggregate('COUNT', null)` |
| `require_roles("admin")` | **Rôles** + **ACL** vérifiées par la plateforme |
| Validation Pydantic côté client | Script client (`g_form`) et **UI Policy** dans le navigateur |
| PyTest + base de test avec rollback | **ATF** (Automated Test Framework) : les données de test sont supprimées après chaque test |
| `docker compose up` | `npm run deploy` (installation sur l'instance) |

## Installation pas à pas

### 1. Créer une instance gratuite

1. Créer un compte sur [developer.servicenow.com](https://developer.servicenow.com).
2. Demander une **Personal Developer Instance** (PDI). Elle a une adresse du type `https://dev123456.service-now.com` et un compte `admin`.

> Une PDI s'endort après quelques heures sans activité : il suffit de la réveiller depuis le site développeur.

### 2. Préparer le projet

Il faut **Node.js 20.18 ou plus récent**.

```bash
git clone https://github.com/soheibihaddaden/servicenow-parc-informatique.git
cd servicenow-parc-informatique
npm install
```

### 3. Relier le projet à l'instance

```bash
npx now-sdk auth --add https://dev123456.service-now.com --type basic --alias pdi
# le SDK demande l'utilisateur (admin) et le mot de passe de l'instance
```

### 4. Compiler puis déployer

```bash
npm run build     # vérifie le code et génère le paquet dans dist/ (aucune instance nécessaire)
npm run deploy    # installe l'application sur l'instance, avec les données de démo
```

### 5. Se donner les rôles

Dans l'instance : **All > User Administration > Users**, ouvrir son utilisateur, onglet **Roles**, ajouter `x_parc_info.manager`.
Puis se déconnecter et se reconnecter, et le menu **Parc informatique** apparaît.

> Pour tester l'approbation, l'utilisateur qui fait la demande doit avoir un **manager** (champ *Manager* de sa fiche utilisateur).

## Scénarios de démonstration

1. **Attribution bloquée** : ouvrir « HP EliteDesk 800 G9 » (en réparation) et choisir un utilisateur dans « Attribué à ». Le champ se vide avec un message d'erreur ; côté serveur, l'enregistrement serait refusé de toute façon.
2. **Statut automatique** : ouvrir « Dell Latitude 5440 » (en stock), choisir un utilisateur, enregistrer. Le statut passe à *Attribué* et la date d'attribution se remplit. Vider l'utilisateur : retour *En stock*.
3. **Licence pleine** : ouvrir « JetBrains IntelliJ IDEA Ultimate » (2 postes), ajouter deux utilisateurs dans la liste « Utilisateurs de la licence ». Le compteur passe à 2/2 avec un avertissement ; un troisième utilisateur est refusé.
4. **Demande de matériel** : **Self-Service > Service Catalog > Hardware > Demande de matériel**. Le manager reçoit l'approbation (**My Approvals**). Une fois approuvée, une tâche de catalogue est créée pour le service informatique ; quand elle est fermée, la demande se clôture.
5. **Tableau de bord** : **All > Platform Analytics > Dashboards > Parc informatique**.

## Lancer les tests automatisés (ATF)

1. Activer l'exécution des tests : **All > Automated Test Framework > Administration > Properties**, cocher *Enable test/test suite execution*.
2. **All > Automated Test Framework > Tests**, filtrer sur « Parc - ».
3. Ouvrir un test puis **Run Test**.

| Test | Ce qu'il vérifie |
| --- | --- |
| Parc - Attribution interdite pour un matériel en réparation | Création et modification refusées, le matériel reste sans utilisateur |
| Parc - Statut synchronisé avec « Attribué à » | Attribuer → *Attribué* + date ; désattribuer → *En stock* ; créer déjà attribué → *Attribué* |
| Parc - Postes de licence contrôlés | Compteur recalculé, licence pleine refusée, doublon refusé, baisse des postes refusée |

Chaque test crée son propre utilisateur avec le rôle gestionnaire (jamais `admin`) ; tout ce qu'il crée est supprimé à la fin.

## Remarques

- **Scope** : l'application utilise le scope `x_parc_info`. Sur une instance d'entreprise, le préfixe doit correspondre au code fournisseur (propriété `glide.appcreator.company.code`) : il faut alors adapter `now.config.json` et les noms de tables.
- **Catalogue** : l'article est rangé dans le catalogue standard *Service Catalog* et la catégorie *Hardware*. Leurs sys_id sont ceux livrés avec toutes les instances ; on peut les vérifier avec `npx now-sdk query sc_category -q 'title=Hardware' -f 'sys_id,title'`.
- **Flow** : le SDK active le flow automatiquement pendant `npm run deploy`. Après une modification dans Flow Designer, `npm run transform` rapatrie les changements dans le code.
