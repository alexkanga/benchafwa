# SCÉNARIOS DE TEST UAT - AFWABENCH

**Version:** 1.0.0
**Date:** $(date +'%d/%m/%Y')
**Objectif:** Valider l'expérience utilisateur et la fonctionnalité de la plateforme

---

## TABLE DES MATIÈRES

1. [Tests Frontend](#tests-frontend)
2. [Tests Administration](#tests-administration)
3. [Rapport de Test](#rapport-de-test)

---

## TESTS FRONTEND

### SCÉNARIO 1: Navigation et Page Accueil
**ID:** UAT-FE-001
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 5 min

#### Objectif
Vérifier que l'utilisateur peut naviguer sur la page d'accueil et accéder aux principales fonctionnalités.

#### Préconditions
- L'utilisateur est sur la page d'accueil (http://localhost:3000/)

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier que la page se charge correctement | Page affichée sans erreur |
| 2 | Vérifier la présence du Navbar avec logo AAEA | Navbar visible avec logo |
| 3 | Vérifier le bouton "S'inscrire" dans le Navbar | Bouton visible et cliquable |
| 4 | Vérifier le slider/carrousel en haut de page | Slider affiché avec 3 slides |
| 5 | Naviguer entre les slides du slider | Slides défilent automatiquement |
| 6 | Vérifier la section "Valeurs Clés" avec 3 cartes | 3 cartes affichées avec icônes |
| 7 | Vérifier la section Benchmarking avec fond lavande | Section visible et esthétique |
| 8 | Vérifier la section "Découvrir nos indicateurs" avec paywall | Section visible avec 3 cartes et verrouillage |
| 9 | Vérifier la section Tarifs avec 3 plans d'abonnement | 3 plans (Bronze 50€, Silver 75€, Gold 100€) |
| 10 | Vérifier le Footer en bas de page | Footer visible avec copyright AAEA 2026 |
| 11 | Cliquer sur "S'inscrire" dans le Navbar | Redirection vers /inscription |

#### Critères de Succès
- ✅ Tous les éléments visuels sont correctement affichés
- ✅ La navigation fonctionne correctement
- ✅ Aucune erreur console visible

---

### SCÉNARIO 2: Page Catalogue des Indicateurs
**ID:** UAT-FE-002
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 10 min

#### Objectif
Vérifier que l'utilisateur peut explorer le catalogue des indicateurs KPI.

#### Préconditions
- L'utilisateur est connecté
- L'utilisateur accède à /catalogue

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier le titre "Catalogue des indicateurs" | Titre affiché avec ligne bleue |
| 2 | Vérifier le filtre par famille | Dropdown visible avec familles KPI |
| 3 | Sélectionner une famille dans le filtre | Tableau filtré par famille |
| 4 | Vérifier le tableau des indicateurs | Colonnes: NOM, FAMILLE, PÉRIODICITÉ, MESURE, MOYENNE, ACTION |
| 5 | Cliquer sur l'icône œil d'un indicateur | Panneau Détails affiché |
| 6 | Vérifier les détails de l'indicateur | Nom, famille, périodicité, description, mode calcul visibles |
| 7 | Cliquer sur l'onglet "Courbe" | Graphique courbe affiché |
| 8 | Cliquer sur l'onglet "Histogramme" | Graphique histogramme affiché |
| 9 | Cliquer sur l'onglet "Camembert" | Graphique camembert affiché |
| 10 | Cliquer sur "Benchmark" dans les détails | Redirection vers /benchmark |
| 11 | Changer la pagination (10 → 15 items/page) | Tableau mis à jour avec nouvelle pagination |
| 12 | Vérifier les mini-barres de performance | Barres vertes affichées sur chaque ligne |

#### Critères de Succès
- ✅ Tableau affiche correctement les indicateurs
- ✅ Filtres fonctionnent correctement
- ✅ Panneau détails affiche les informations complètes
- ✅ Graphiques s'affichent correctement
- ✅ Pagination fonctionne

---

### SCÉNARIO 3: Page Opérateurs
**ID:** UAT-FE-003
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 8 min

#### Objectif
Vérifier que l'utilisateur peut consulter la liste des opérateurs.

#### Préconditions
- L'utilisateur accède à /operateurs

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier le titre "Opérateurs" | Titre affiché avec ligne bleue |
| 2 | Vérifier la grille de cards responsive | Cards organisées en 1/2/3 colonnes selon l'écran |
| 3 | Vérifier que les 7 opérateurs sont affichés | SODECI, ONEE, ONEP, SDE, ONAS, GWCL, NWSC |
| 4 | Vérifier les badges "Membre" sur les cartes membres | Badge "Membre" visible sur les opérateurs membres |
| 5 | Cliquer sur "Voir les détails" d'un opérateur | Redirection vers /operateurs/[id] |
| 6 | Vérifier les informations sur chaque card | Nom, code, bannière, infos basiques visibles |

#### Critères de Succès
- ✅ Tous les opérateurs sont affichés
- ✅ Les badges sont correctement appliqués
- ✅ La navigation vers les détails fonctionne
- ✅ Responsive design fonctionne

---

### SCÉNARIO 4: Page Détails Opérateur
**ID:** UAT-FE-004
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 12 min

#### Objectif
Vérifier que l'utilisateur peut consulter les détails d'un opérateur et ses indicateurs.

#### Préconditions
- L'utilisateur clique sur un opérateur depuis la page /operateurs

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier le bloc "Profil opérateur" | Layout 2 colonnes visible |
| 2 | Vérifier la colonne gauche (carte identité) | Logo, nom, sigle, email, téléphone, site, adresse visibles |
| 3 | Vérifier la colonne droite (fiche signalétique) | 10 champs: Date création, Capital, Siège, Pays, Région, Ville, Revenu, Employés, Hommes, Femmes |
| 4 | Vérifier le bloc "Liste des indicateurs" | Tableau avec filtres visible |
| 5 | Sélectionner une famille dans le filtre | Tableau filtré par famille |
| 6 | Sélectionner une période via date range picker | Tableau mis à jour |
| 7 | Cliquer sur un indicateur dans le tableau | Zone détails indicateur affichée |
| 8 | Vérifier les 3 onglets de visualisation | Courbe, Histogramme, Camembert |
| 9 | Vérifier le tableau comparaison multi-opérateurs | Tableau avec comparaison visible |
| 10 | Cliquer sur l'icône cadenas d'un indicateur membre | Message "Accès restreint" affiché |

#### Critères de Succès
- ✅ Profil opérateur complet affiché
- ✅ Fiche signalétique complète affichée
- ✅ Tableau indicateurs avec filtres fonctionnels
- ✅ Zone détails avec visualisations
- ✅ Comparaison multi-opérateurs visible

---

### SCÉNARIO 5: Page Benchmark
**ID:** UAT-FE-005
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 15 min

#### Objectif
Vérifier que l'utilisateur peut effectuer des comparaisons de benchmarking.

#### Préconditions
- L'utilisateur est connecté (abonnement Silver ou Gold)
- L'utilisateur accède à /benchmark

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier la carte de filtres | Tous les filtres visibles |
| 2 | Sélectionner une date range (Début → Fin) | Dates sélectionnées |
| 3 | Sélectionner une famille d'indicateur | Dropdown rempli |
| 4 | Sélectionner un indicateur (champ obligatoire) | Indicateur sélectionné |
| 5 | Sélectionner plusieurs opérateurs (min. 1) | Opérateurs cochés dans checkboxes |
| 6 | Cliquer sur "Actualiser" | Données chargées et zone résultats affichée |
| 7 | Vérifier les 3 KPI cards | Nombre valeurs, Moyenne, Médiane affichés |
| 8 | Vérifier la carte Donut | Donut "Moyenne des données prélevées" affiché |
| 9 | Cliquer sur l'onglet "Courbe" | Graphique courbe multi-opérateurs affiché |
| 10 | Cliquer sur l'onglet "Histogramme" | Histogramme groupé par date affiché |
| 11 | Cliquer sur l'onglet "Camembert" | Camembert répartition par opérateur affiché |
| 12 | Utiliser les boutons Zoom In/Out | Graphique zoomé/dézoomé |
| 13 | Cliquer sur "Download" | Export des données (CSV/PDF) |
| 14 | Vérifier le tableau détaillé | Colonnes: OPÉRATEURS, MOYENNE + dates |

#### Critères de Succès
- ✅ Filtres avancés fonctionnent correctement
- ✅ Validation des champs obligatoires
- ✅ Visualisations multi-formats affichées
- ✅ Outils de zoom/download fonctionnels
- ✅ Tableau détaillé correct

---

### SCÉNARIO 6: Page Inscription
**ID:** UAT-FE-006
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 10 min

#### Objectif
Vérifier qu'un nouvel utilisateur peut s'inscrire sur la plateforme.

#### Préconditions
- L'utilisateur accède à /inscription

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier la Hero section "Devenir membre" | Titre et sous-titre affichés |
| 2 | Vérifier la progress bar à 3 étapes | 3 étapes visibles: Infos perso, Organisation, Plan |
| 3 | Remplir Étape 1: Prénom, Nom, Email, Téléphone, Mot de passe | Champs remplis |
| 4 | Cliquer sur "Suivant" sans remplir les champs | Messages d'erreur affichés |
| 5 | Remplir correctement Étape 1 et cliquer sur "Suivant" | Progression à Étape 2 |
| 6 | Remplir Étape 2: Nom organisation, Position, Type org, Site web | Champs remplis |
| 7 | Cliquer sur "Suivant" | Progression à Étape 3 |
| 8 | Vérifier les 3 plans d'abonnement | Bronze (50€), Silver (75€), Gold (100€) |
| 9 | Sélectionner le plan Silver | Plan Silver sélectionné avec border bleu |
| 10 | Cliquer sur "Précédent" | Retour à Étape 2 |
| 11 | Cliquer sur "Suivant" | Retour à Étape 3 |
| 12 | Cliquer sur "Valider" après sélection | Formulaire soumis avec succès |
| 13 | Vérifier les mentions légales | Liens "Conditions" et "Politique de confidentialité" visibles |

#### Critères de Succès
- ✅ Wizard fonctionne correctement (Suivant/Précédent)
- ✅ Validation des champs obligatoires
- ✅ Sélection des plans d'abonnement
- ✅ Soumission du formulaire fonctionnelle

---

### SCÉNARIO 7: Test Responsive Mobile
**ID:** UAT-FE-007
**Priorité:** Haute
**Type:** UX/UI
**Estimation:** 15 min

#### Objectif
Vérifier que la plateforme fonctionne correctement sur mobile.

#### Préconditions
- Utiliser les DevTools en mode mobile (320px - 768px)

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Ajuster la fenêtre à 375px (iPhone) | Layout adapté au mobile |
| 2 | Vérifier le Navbar sur mobile | Menu hamburger visible |
| 3 | Cliquer sur le menu hamburger | Menu mobile déployé |
| 4 | Vérifier la page d'accueil sur mobile | Sections empilées verticalement |
| 5 | Vérifier le tableau sur mobile | Tableau scrollable horizontalement |
| 6 | Vérifier les cards sur mobile | Cards en 1 colonne |
| 7 | Vérifier le formulaire sur mobile | Champs et boutons adaptés |
| 8 | Ajuster la fenêtre à 768px (Tablette) | Layout adapté à la tablette |

#### Critères de Succès
- ✅ Layout responsive sur toutes les tailles d'écran
- ✅ Navigation mobile fonctionnelle
- ✅ Touch targets suffisamment grands (min. 44px)
- ✅ Pas de scroll horizontal inattendu

---

## TESTS ADMINISTRATION

### SCÉNARIO 8: Login Admin et Dashboard
**ID:** UAT-AD-001
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 5 min

#### Objectif
Vérifier qu'un administrateur peut se connecter et accéder au dashboard.

#### Préconditions
- L'utilisateur accède à /admin

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier que la page admin se charge | Page affichée |
| 2 | Vérifier le layout admin avec sidebar | Sidebar gauche visible avec logo AAEA |
| 3 | Vérifier le header du haut | Avatar admin et bouton logout visibles |
| 4 | Vérifier les KPI cards du dashboard | 6 cards: Total abonnés, Opérateurs, Indicateurs, Données, Revenu, Taux activité |
| 5 | Vérifier les "Activités récentes" | Liste de 5 activités affichée |
| 6 | Vérifier les "Tâches à venir" | 4 tâches avec priorités affichées |
| 7 | Cliquer sur "Retour au site" dans sidebar | Redirection vers / |

#### Critères de Succès
- ✅ Dashboard affiche correctement les KPIs
- ✅ Sidebar navigation fonctionne
- ✅ Logout fonctionne

---

### SCÉNARIO 9: Gestion des Abonnés
**ID:** UAT-AD-002
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 15 min

#### Objectif
Vérifier qu'un administrateur peut gérer les abonnés.

#### Préconditions
- Administrateur connecté
- Accès à /admin/subscribers

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier les stats cards (Total, Actifs, En attente, Suspendus) | Chiffres affichés |
| 2 | Utiliser le filtre recherche | Tableau filtré par recherche |
| 3 | Sélectionner un statut dans le filtre | Tableau filtré par statut |
| 4 | Cliquer sur "Ajouter un abonné" | Modal création affichée |
| 5 | Remplir le formulaire et valider | Abonné créé avec succès |
| 6 | Cliquer sur l'icône "Modifier" d'un abonné | Modal modification affichée |
| 7 | Modifier un champ et sauvegarder | Abonné modifié avec succès |
| 8 | Cliquer sur l'icône "Supprimer" d'un abonné | Modal confirmation affichée |
| 9 | Confirmer la suppression | Abonné supprimé avec succès |
| 10 | Vérifier la pagination | Pagination fonctionnelle |

#### Critères de Succès
- ✅ CRUD complet fonctionnel
- ✅ Filtres de recherche et statut fonctionnels
- ✅ Pagination fonctionne

---

### SCÉNARIO 10: Gestion des Opérateurs
**ID:** UAT-AD-003
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 15 min

#### Objectif
Vérifier qu'un administrateur peut gérer les opérateurs.

#### Préconditions
- Administrateur connecté
- Accès à /admin/operators

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier les stats cards | Chiffres affichés |
| 2 | Vérifier le tableau des opérateurs | Colonnes: Nom, Code, Pays, Statut, Actions |
| 3 | Cliquer sur "Ajouter un opérateur" | Modal création affichée |
| 4 | Remplir tous les champs obligatoires | Formulaire valide |
| 5 | Sélectionner une catégorie | Dropdown rempli |
| 6 | Sauvegarder l'opérateur | Opérateur créé avec succès |
| 7 | Vérifier les badges "Membre" et statut | Badges corrects |
| 8 | Modifier un opérateur existant | Modification réussie |
| 9 | Supprimer un opérateur non utilisé | Suppression réussie |

#### Critères de Succès
- ✅ CRUD complet fonctionnel
- ✅ Badges correctement appliqués
- ✅ Catégories sélectionnables

---

### SCÉNARIO 11: Gestion des Données KPI (Workflow Validation)
**ID:** UAT-AD-004
**Priorité:** Critique
**Type:** Fonctionnel
**Estimation:** 20 min

#### Objectif
Vérifier le workflow de validation des données KPI.

#### Préconditions
- Administrateur connecté
- Accès à /admin/kpi-values

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier l'onglet "Attente de validation" | Tableau avec données PENDING affiché |
| 2 | Cliquer sur le bouton "Valider" (check) d'une donnée | Donnée passée à VALIDATED |
| 3 | Cliquer sur le bouton "Rejeter" (X) d'une donnée | Modal rejet affichée |
| 4 | Saisir un motif de rejet et confirmer | Donnée passée à REJECTED |
| 5 | Cliquer sur l'onglet "Données validées" | Tableau avec données VALIDATED affiché |
| 6 | Vérifier le toggle "Modifiable" | Toggle affiché |
| 7 | Cliquer sur "Nouvelle valeur" d'une donnée | Modal modification affichée |
| 8 | Modifier la valeur et sauvegarder | Donnée modifiée avec succès |
| 9 | Cliquer sur l'onglet "Données à renseigner" | Tableau avec données à compléter affiché |
| 10 | Cliquer sur "Saisir" d'une donnée | Modal saisie affichée |
| 11 | Saisir une valeur et sauvegarder | Donnée renvoyée en attente de validation |

#### Critères de Succès
- ✅ Workflow de validation complet fonctionnel
- ✅ Les 3 onglets fonctionnent correctement
- ✅ Validation avec ou sans motif
- ✅ Modification des données validées possible

---

### SCÉNARIO 12: Paramétrage de la Page Accueil
**ID:** UAT-AD-005
**Priorité:** Haute
**Type:** Fonctionnel
**Estimation:** 12 min

#### Objectif
Vérifier qu'un administrateur peut configurer la page d'accueil.

#### Préconditions
- Administrateur connecté
- Accès à /admin/settings/home

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier l'onglet "Liste des slides" | Tableau avec 3 slides affiché |
| 2 | Cliquer sur le toggle Actif/Inactif d'un slide | Statut changé |
| 3 | Cliquer sur "Ajouter un slide" | Modal création affichée |
| 4 | Remplir les champs bilingues et sauvegarder | Slide créé avec succès |
| 5 | Cliquer sur l'onglet "Première section" | Tableau avec 3 cards affiché |
| 6 | Modifier une card existante | Modification réussie |
| 7 | Cliquer sur l'onglet "Seconde section" | Tableau avec vidéo affiché |
| 8 | Modifier la vidéo existante | Modification réussie |
| 9 | Supprimer un élément | Suppression réussie |

#### Critères de Succès
- ✅ Configuration des slides fonctionne
- ✅ Configuration des cartes fonctionne
- ✅ Configuration de la vidéo fonctionne
- ✅ Toggle actif/inactif fonctionne

---

### SCÉNARIO 13: Gestion des Administrateurs
**ID:** UAT-AD-006
**Priorité:** Haute
**Type:** Fonctionnel
**Estimation:** 10 min

#### Objectif
Vérifier qu'un administrateur peut gérer les comptes administrateurs.

#### Préconditions
- Administrateur SUPER_ADMIN connecté
- Accès à /admin/settings/admins

#### Étapes de Test

| Étape | Action | Résultat Attendu |
|-------|---------|------------------|
| 1 | Vérifier les stats cards (Total, Actifs, En attente) | Chiffres affichés |
| 2 | Vérifier le tableau des administrateurs | Colonnes: Nom, Email, Rôle, Statut, Dernière connexion, Actions |
| 3 | Vérifier les badges de rôle | Super Admin (violet), Admin (bleu), Éditeur (gris) |
| 4 | Vérifier les badges de statut | Actif (vert), En attente (gris), Inactif (gris) |
| 5 | Cliquer sur "Ajouter un admin" | Modal création affichée |
| 6 | Sélectionner le rôle "Admin" | Dropdown rempli |
| 7 | Sélectionner le statut "Actif" | Dropdown rempli |
| 8 | Sauvegarder le nouvel administrateur | Administrateur créé avec succès |
| 9 | Tenter de supprimer le SUPER_ADMIN | Message "Impossible de supprimer le super administrateur" |
| 10 | Modifier un administrateur existant | Modification réussie |

#### Critères de Succès
- ✅ CRUD complet fonctionnel
- ✅ Badges rôle et statut corrects
- ✅ Protection SUPER_ADMIN contre suppression
- ✅ Génération automatique du mot de passe

---

## RAPPORT DE TEST

### Template de Résultat

| ID Scénario | Nom | Priorité | Résultat | Temps | Remarques |
|--------------|------|-----------|----------|--------|----------|
| UAT-FE-001 | Navigation et Page Accueil | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-FE-002 | Page Catalogue des Indicateurs | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-FE-003 | Page Opérateurs | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-FE-004 | Page Détails Opérateur | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-FE-005 | Page Benchmark | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-FE-006 | Page Inscription | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-FE-007 | Test Responsive Mobile | Haute | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-AD-001 | Login Admin et Dashboard | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-AD-002 | Gestion des Abonnés | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-AD-003 | Gestion des Opérateurs | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-AD-004 | Gestion des Données KPI | Critique | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-AD-005 | Paramétrage Page Accueil | Haute | ⬜ Pass / ❌ Fail | ____ min | |
| UAT-AD-006 | Gestion des Administrateurs | Haute | ⬜ Pass / ❌ Fail | ____ min | |

### Résumé

**Total Scénarios:** 13
**Scénarios Testés:** ___
**Réussites:** ___ (___%)
**Échecs:** ___ (___%)
**Critiques:** ___
**Hautes:** ___

### Bugs Identifiés

| ID | Description | Sévérité | Statut |
|----|-------------|-----------|--------|
| | | ⬜ Nouveau / ⬜ En cours / ⬜ Résolu |

### Recommandations

1.
2.
3.

---

**Testeur:** _________________
**Date:** _________________
**Signature:** _________________
