**[Structure de la page accueil]{.mark} (tout contenu doit être
paramétrable dans l'interface d'administration)**

**1) Header / Navbar (barre de navigation)**

Objectif : navigation principale + accès auth + langue.

Composition

-   Zone gauche :

    -   Logo institutionnel Association africaine de l\'eau et de
        l\'assainissement (AfWASA/AAEA).

> ![Accueil](media/image1.jpeg){width="5.316666666666666in"
> height="2.554015748031496in"}

-   Zone centrale : menu horizontal

    -   Accueil (actif, surligné en bleu)

    -   Catalogue des indicateurs

    -   Opérateurs

    -   Benchmark

    -   Se connecter

-   Zone droite (CTA) :

    -   Bouton "S'inscrire" vert (arrondi)

    -   Sélecteur langue "Français" (bouton/dropdown)

Détails UI

-   Fond blanc, hauteur \~70--90px, ombre légère.

-   États : lien actif (bleu), hover.

**2) Hero (bannière principale) (section défilante Slider)**

Objectif : proposition de valeur + crédibilité (logos
partenaires/opérateurs).

Composition (cette composition représente 1 item, on doit avoir 3 ou 5
items et pouvoir mettre à jour dans l'interface d'administration)

-   Background image

-   Bloc texte centré :

    -   H1 en MAJUSCULES, très gras :\
        "INDICATEUR DE PERFORMANCE, ANALYSE EN TEMPS REELLE,
        BENCHMARKING"

    -   Sous-titre gris, centré :\
        "La première plateforme de communication et d'échange de données
        entre le grand public et les professionnels du milieu de l'eau."

Détails UI

-   Typo très grande, couleur bleu marine.

-   Le sous-titre est semi-transparent/gris (effet "léger").

**3) Section "3 cartes" (valeurs clés)**

Objectif : expliquer les 3 bénéfices.

Layout

-   3 cards sur une ligne (desktop), avec :

    -   Illustration en haut

    -   Titre en gras

    -   Paragraphe descriptif

Cartes

1.  Analyse en temps réelle\
    Texte : découverte/visualisation + puissance d'analyse/algorithmes.

2.  Indicateur de performance\
    Texte : mise en avant d'indicateurs pour décision & interprétation.

3.  Benchmarking\
    Texte : se comparer aux "concurrents" / meilleurs du secteur.

Détails UI

-   Cards très larges, grands arrondis, ombre marquée.

-   Espacement important entre cards.

**4) Section "Benchmarking en temps réel" + vidéo (la section que tu
précises)**

Objectif : présenter le "mode analyse" + contenu média (YouTube).

Layout attendu

-   Fond mauve très clair (lavande).

-   Grille 2 colonnes :

    -   Colonne gauche :

        -   Titre : "Benchmarking en temps réel"

        -   Un texte descriptif sous le titre (tu confirmes qu'il
            existe).

    -   Colonne droite :

        -   Bloc YouTube embed (iframe) -- non chargé sur ta capture,
            mais présent.

Détails UI

-   Le titre est gros, noir, aligné à gauche.

-   L'embed doit être responsive (ratio 16:9).

**5) Section "Découvrez nos meilleurs indicateurs" (teaser catalogue)**

Objectif : pousser vers le catalogue + teaser d'indicateurs (avec
paywall).

Composition

-   Titre centré + soulignement (barre horizontale)

-   Sous-texte : "Commencez le benchmarking..."

-   Bouton CTA : "Accéder au catalogue" (bleu, icône à gauche)

-   3 cards indicateurs (aperçu) :

    -   Titre en haut (ex. "Taux de recouvrement...", "Performance du
        réseau...", "Taux de couverture...")

    -   Zone centrale volontairement vide (place pour
        mini-graph/preview)

    -   Bas de card :

        -   Pour certains : "Réservé aux membres" + bouton "S'abonner"

        -   Pour d'autres : bouton "Détails"

Détails UI

-   Cards fond gris très clair, ombre légère.

-   Boutons bleus rectangulaires (coins arrondis modérés).

**6) Section Tarifs / Abonnements**

Objectif : conversion.

Composition

-   Fond bleu foncé plein écran.

-   Titre blanc : "Des formules adaptées à votre besoin"

-   Sous-titre blanc : "Veuillez choisir la formule..."

-   3 cards pricing :

    -   FORMULE SILVER -- 75 € (texte et valeur dynamique)

    -   FORMULE GOLD -- 100 €

    -   FORMULE BRONZE -- 50 €

    -   Petit texte descriptif

    -   Bouton "commencer" (bleu, forme pilule)

Détails UI

-   Cards blanches très grandes, gros prix.

-   Ombre plus forte sur la card de droite (effet "focus").

**7) Footer**

-   Barre noire/anthracite

-   Texte centré (Langue Français): « Copyright © 2026 Association
    Africaine de l\'Eau et de l\'Assainissement » ou Texte centré
    (Langue Anglais): « Copyright © 2026 African Water and Sanitation
    Association »

**[Structure de la page Catalogue des indicateurs]{.mark}**

Voici la **structure (sections) de la page "Catalogue des indicateurs"**

**1) Header (commun au site)**

-   Logo AfWASA/AAEA à gauche

-   Menu : Accueil \| **Catalogue des indicateurs** (actif) \|
    Opérateurs \| Benchmark \| Se connecter

-   CTA : **S'inscrire** (vert) + sélecteur **Français (choix langue
    anglais / Français)**

**2) En-tête de page (titre + filtre)**

Dans un conteneur "card" sur fond gris clair :

-   **Titre de page** : CATALOGUE DES INDICATEURS

-   À droite : **filtre dropdown** Sélectionner une famille... (filtrage
    par "famille" d'indicateurs)

-   Une **fine ligne bleue** sous l'en-tête (style "section active /
    séparation")

**3) Zone principale (layout 2 colonnes)**

**3.1 Colonne gauche --- Tableau des indicateurs (liste)**

Un tableau type "data grid" avec :

-   **Colonnes visibles**

    -   NOM : libellé de l'indicateur (ex. taux de recouvrement,
        continuité du service...)

    -   PERIODICITÉ : ici on voit "Mensuelle", « annuelle » etc.

    -   MESURE : ici "%", ou ratio nombre etc.

    -   MOYENNE : valeur moyenne (ex. 47.84%, 52.04%...) + petit
        **mini-indicateur visuel** (barres vertes 5 barres vertes ou 1
        ou 2 ou 3 ou 4 selon la valeur de l'indicateur)

    -   Colonnes d'**actions** à droite (icônes)

-   **Éléments par ligne**

    -   Une petite icône à gauche du nom (type "stat/graph",
        probablement accès rapide à un graphe)

        -   Au survol du nom de l'indicateur , la description de
            l'indicateur s'affiche en infobulle

        -   au clic sur l'icone œil, le bloc de droite « Détails »
            affiche (En ajax) les infos sur l'indicateur (Famille,
            Périodicité, Description de l'indicateur, Mode de calcul)

    -   Une icône **cadenas** (rouge/vert) : suggère **accès restreint /
        réservé** vs accessible public

        -   Une icône **œil** : action "voir / détails" permet affiche
            (En ajax) les infos sur l'indicateur (Famille, Périodicité,
            Description de l'indicateur, Mode de calcul)

**3.2 Colonne droite**

**--- Panneau "Détails"**

Un bloc fixe (card) intitulé **"Détails"** avec un texte d'aide (quand
on arrive par defaut, aucun indicateur sélectionné)

-   "Veuillez sélectionner un élément du tableau pour voir ses détails"

**--- Panneau en dessous de "Détails"**

Ce bloc (qui apparaît **sous "Détails"** et aussi quand tu cliques sur
l'icône **œil**) est une **carte de visualisation rapide d'un
indicateur**.

**Structure UI du bloc**

**1) Barre d'onglets (en haut)**

-   3 onglets "type de graphique" :

    -   **Courbe** (actif, fond bleu)

    -   **Histogramme**

    -   **Camembert**

-   À droite, une **icône loupe (+)** : action de **zoom /
    agrandissement** du graphe (souvent ouvre un modal ou une vue
    élargie).

**2) Titre de l'indicateur**

-   Le libellé complet de l'indicateur en gras (ex. :\
    "Taux de respect du délai maximal d'ouverture des branchements...")

**3) Note explicative du graphe**

-   Ligne "NB" :\
    *"Le graphe représente la moyenne des données de l'indicateur de
    tous les opérateurs"*\
    ➜ donc ici, ce n'est pas un opérateur précis : c'est une **moyenne
    globale**. Tu peux innover ici et proposer toi-même quelque chose
    d'optimisé

**4) Zone graphique**

-   Dans ta capture (onglet **Courbe**) :

    -   **Graphique en courbe avec aire remplie** (area chart)

    -   Points visibles sur la courbe (marqueurs)

    -   Axe X : dates (ex. 01/01/2021, 01/07/2021, 01/01/2022,
        01/07/2022)

    -   Axe Y : échelle numérique (0 → \~60)

**5) Call-to-action (en bas à droite)**

-   Bouton **"Benchmark"** (style contour bleu)

-   Action attendue : aller vers une page/écran de **benchmark
    détaillé** (comparaisons, filtres, opérateurs, etc.) pour cet
    indicateur.

**Comportement attendu**

-   **Cliquer un onglet** change le type de visualisation (courbe ↔
    histogramme ↔ camembert) en gardant **le même indicateur**.

-   **Loupe (+)** : affiche la même viz en **plein écran** ou en modal.

-   **Bouton Benchmark** : ouvre le module de comparaison (souvent avec
    choix opérateurs/période).

**4) Pied du tableau --- Pagination & taille de page**

En bas de la colonne gauche :

-   Pagination (pages 1,2,3... + flèches)

-   Sélecteur de taille : 14 / page (nombre d'indicateur a afficher 10,
    15, 20, 25, 50) qui définit directement le nombre de page

**Résumé fonctionnel (ce que la page permet)**

1.  Filtrer la liste par **famille** (dropdown)

2.  Parcourir les indicateurs (table paginée)

3.  Cliquer une ligne pour afficher ses **détails** à droite

4.  Selon droits/abonnement : certaines actions semblent
    **verrouillées** (cadenas)

**Structure de la page Opérateurs**

**1) Header / Navbar (commun au site)**

**2) Zone contenu principale : "Catalogue des opérateurs" (grille de
cards)**

**Objectif :** lister les opérateurs sous forme de cartes, avec un accès
aux détails.

-   Fond de page gris très clair.

-   **Grille de cartes** (multi-colonnes en desktop, responsive en
    mobile/tablette).

**Contenu d'une carte "Opérateur"**

Chaque card suit la même structure :

1.  **Bandeau image/logo** en haut

    -   soit un logo réel (ex : MTN),

    -   soit une image placeholder (icône photo sur fond gris).

2.  **Nom de l'opérateur** (ex : "mtn cote d'ivoire", "monEntreprise",
    "AEE")

3.  **Bloc d'infos** (avec petites icônes à gauche) :

    -   **Date de création**

    -   **Capital** (montant + devise)

    -   **Siège social** (format "Pays -- Ville", ex : Côte d'Ivoire --
        Abidjan)

4.  **Bouton d'action** en bas : **"Voir les détails"** (bouton bleu
    pleine largeur)

**3) Pagination (bas de liste)**

-   Contrôles simples : **\< 1 2 \>**

-   Page active surlignée (ici "1")

**4) Footer**

-   Bandeau sombre avec texte centré :\
    "Copyright © 2022 ASSOCIATION AFRICAINE DE L'EAU ET DE
    L'ASSAINISSEMENT"

Quand on clique sur le bouton « **Voir les détails » on affiche page**

**[Détails opérateur (voir ci-dessous)]{.mark}**

**1) Header / Navbar (commun)**

**2) Bloc "Profil opérateur" (haut de page, 2 colonnes)**

**2.1 Colonne gauche : carte identité + logo**

-   **Grand visuel/logo** (ex : Orange) dans une zone grise.

-   En dessous : liste d'infos "contact / identité" (avec petites
    icônes) :

    -   Nom de l'entreprise

    -   Sigle

    -   Email

    -   Téléphone

    -   Site internet (champ prévu)

    -   Adresse (champ prévu)

**2.2 Colonne droite : carte "caractéristiques" (fiche)**

Liste en lignes "libellé à gauche / valeur à droite", séparées par des
traits fins :

-   Est membre ? (Oui/Non)

-   Personnel number

-   Type d'organisation (+ "autre type...")

-   Date de création

-   Pays / Région / Ville du siège social

-   Chiffre d'affaire

-   Nombre total d'employés (+ hommes / femmes)

-   Catégorie (badge, ex : "Grand opérateur")

👉 Ce bloc sert de **fiche signalétique** de l'opérateur.

**3) Bloc "Liste des indicateurs" (table + filtres)**

**3.1 Barre d'outils / filtres (au-dessus du tableau)**

-   Titre : **Liste des indicateurs**

-   Filtre **Famille des indicateurs** (dropdown : "Sélectionner une
    famille...")

-   Filtre **Date** : plage **date début → date fin** (date range
    picker)

**3.2 Tableau des indicateurs (pour cet opérateur)**

Colonnes visibles :

-   **NOM** (libellé indicateur)

-   **FAMILLE**

-   **PÉRIODICITÉ** (ex : Mensuelle)

-   **MESURE** (ex : %)

-   **MOYENNE** (valeur + petit indicateur visuel type mini-barres)

-   **Statut** (badge ex : "Publique")

-   **Action** : icône **œil** (voir les détails de l'indicateur)

**3.3 Pagination**

-   Pagination simple (précédent / page / suivant)

-   Sélecteur de taille (ex : **5 / page**)

**4) Zone "Détails de l'indicateur sélectionné" (en dessous du
tableau)**

Cette zone a **2 états** :

**4.1 État vide (aucun indicateur sélectionné)**

-   Message centré en haut :\
    **« Veuillez sélectionner un élément du tableau pour voir les
    détails »**

-   Les blocs dessous sont présents mais non renseignés.

**4.2 État rempli (après clic sur l'icône œil d'une ligne)**

La zone devient un layout "gauche + droite" :

**A) Panneau gauche : Détails (fiche indicateur)**

Carte verticale avec :

-   Titre : **Détails**

-   Nom de l'indicateur

-   Famille

-   Périodicité

-   **Description** (texte explicatif)

-   **Mode de calcul** (formule/explication)

**B) Panneau droite haut : Visualisation**

Carte graphique intitulée : **"Evolution par rapport au temps"**

-   Onglets (switch) : **courbe** \| Histogramme \| camembert

-   Zone graphe (axes + grille).\
    (Dans ta capture, la courbe est sélectionnée et le graphe peut être
    vide selon les données.)

**C) Panneau droite bas : Liste des données de l'opérateur**

-   Titre : **Liste des données de l'opérateur**

-   Tableau avec colonnes : **OPÉRATEURS** \| **MOYENNE**

-   État "No Data" si aucune donnée disponible

**En résumé (logique de navigation)**

1.  **Voir les détails** → ouvre la fiche opérateur + liste des
    indicateurs

2.  **Clic œil** sur un indicateur → remplit la zone détails (fiche +
    graphe + tableau données)

3.  **Filtres Famille/Date** → changent les données affichées
    (moyennes + graphe + tableau)

**[Structure de la page Benchmark]{.mark}**

**1) Header / Navbar (commun)**

-   Logo + identité African Water and Sanitation Association
    (AfWASA/AAEA) à gauche

-   Menu : Accueil \| Catalogue des indicateurs \| Opérateurs \|
    **Benchmark** (actif) \| Se connecter

-   CTA : **S'inscrire** (vert, avec chevron) + sélecteur langue
    **Français**

**2) Bandeau titre de page**

Bloc en haut du contenu, avec une séparation fine bleue :

-   **Titre** : BENCHMARK

-   **Sous-titre** : Améliorer la performance

**3) Carte "Filtre sur les données des indicateurs" (zone de filtrage)**

C'est la section principale au-dessus des résultats.

**3.1 Ligne "période + actions"**

-   Un **date range picker** : date début --- date fin (avec icône
    calendrier)

-   Boutons à droite :

    -   **réinitialiser** (bouton contour)

    -   **Actualiser** (bouton bleu avec icône refresh)

**3.2 Ligne des filtres (dropdowns / champs)**

Une rangée de champs (certains obligatoires marqués par astérisque
rouge) :

-   **Famille d'indicateur** (dropdown) --- *obligatoire (?)*

-   **\* Indicateur** (dropdown) --- **obligatoire**

-   **Région** (dropdown)

-   **Pays** (dropdown)

-   **\* Opérateurs** (multi-select) --- **obligatoire**

    -   placeholder : "Choisir les opérateurs"

Remarque : l'UX suggère un workflow : **Famille → Indicateur → Région
(possibilité de choisir toutes les regions, Afrique du centre, Afrique
australe, Afrique du nord, Afrique de l'est, Afrique de l'ouest) → Pays
(possibilité de selection multiple) → Opérateurs (possibilité de
sélection multiple) → Actualiser (cliquer pour afficher les résultats
des sélections)**.

**4) Zone Résultats / Analyse (état initial "vide")**

Sous la carte de filtres, on voit la zone qui affichera les analyses
(graphiques/tableaux), mais en première arrivée :

-   Les blocs de contenu sont **présents** mais floutés / non renseignés
    (placeholders).

-   Message central en bas :

    -   **« Veuillez sélectionner les options pour faire l'analyse »**\
        ➡️ C'est l'état "no selection", tant que les champs obligatoires
        ne sont pas remplis et/ou que "Actualiser" n'a pas été lancé.

**Structure globale (résumé)**

1.  **Navbar**

2.  **Titre page (Benchmark + slogan)**

3.  **Card Filtres** (date range + dropdowns + reset/refresh)

4.  **Zone Analyse** (placeholders) + message "sélectionnez les
    options..."

**[Structure de la page Benchmark avec filtres sélectionnés]{.mark}**

**1) Header / Navigation (commun)**

-   Logo + identité African Water and Sanitation Association
    (AfWASA/AAEA)

-   Menu : Accueil \| Catalogue des indicateurs \| Opérateurs \|
    **Benchmark** (actif) \| Se connecter

-   CTA : **S'inscrire** + sélecteur langue

**2) Bandeau de page**

-   Titre : **BENCHMARK**

-   Sous-titre : **Améliorer la performance**

-   Ligne de séparation fine (bleue)

**3) Bloc "Filtre sur les données des indicateurs" (card de filtres)**

**3.1 Ligne "période + actions"**

-   **Date range** : date début --- date fin (+ icône calendrier)

-   Boutons à droite :

    -   **réinitialiser**

    -   **Actualiser** (déclenche le recalcul/rafraîchissement des
        résultats)

**3.2 Ligne des champs de filtre (inputs)**

-   **Famille d'indicateur** (dropdown) : ici "Technique"

-   **\* Indicateur** (dropdown obligatoire) : ici "Taux de couverture
    (ou taux...)"

-   **Région** (dropdown) : ici "Toutes les régions"

-   **Pays** (multi-select / tags) : ici "Côte d'Ivoire + 2 ..."

-   **\* Opérateurs** (multi-select obligatoire) : ici "SODECI + 1 ..."

**3.3 Info de contexte (sous les filtres)**

-   Une ligne d'aide : **"(Périodicité : Périodicité mensuelle)"**\
    → rappelle la granularité des données pour l'indicateur choisi.

**4) Bloc "Statistiques rapides" (KPI cards)**

Une rangée de petites cartes de synthèse (valeurs calculées à partir des
filtres) :

-   **Nombre de valeur prélevée** : ex. 49

-   **Moyenne** : ex. 48.0 + "Formule de calcul"

-   **Médiane** : ex. 6 + "Formule de calcul"

*(Ces cartes servent à résumer le dataset filtré avant d'aller dans les
graphes.)*

**5) Bloc "Visualisations" (2 zones principales)**

**5.1 Carte gauche : "Moyenne des données prélevées" (donut / jauge)**

-   Un **donut** affichant la **moyenne** (ex. 48.0%)

-   En dessous : rappel de la **formule de calcul**

**5.2 Carte droite : "Évolution par rapport au temps" (graph
principal)**

-   **Tabs** : courbe \| histogramme \| camembert

-   Graph (par défaut courbe/aire) avec :

    -   **Séries par opérateur** (legend à droite : ex. ONEP, SODECI)

    -   Petites icônes d'actions (zoom/téléchargement/etc. selon la lib
        chart utilisée)

*(C'est le cœur analytique : comparaison temporelle multi-opérateurs.)*

**6) Bloc "Liste des données des opérateurs" (table détaillée)**

Un tableau récapitulatif en bas :

-   Colonnes : **OPÉRATEURS \| MOYENNE \| (dates/périodes)**\
    (ex. 01/01/2022, 01/02/2022, ...)

-   Lignes : une par opérateur (ex. ONEP, SODECI)

-   Dans "MOYENNE" : valeur + petit indicateur visuel (mini-barres)

*(Ce tableau sert de "preuve" et de détail : on voit les valeurs par
période, opérateur par opérateur.)*

**Lecture "composants" (si tu veux le reconstruire proprement en
Next.js)**

-   BenchmarkPage

    -   PageTitle

    -   BenchmarkFilters (date range + dropdowns + multi-select +
        reset/refresh)

    -   KpiCardsRow

    -   ChartsRow (AverageDonutCard + TrendChartCard avec tabs)

    -   OperatorsDataTable

[Description du graph principal de comparaison]{.mark}

**1) Onglet Histogramme**

Contenu attendu

-   Titre du bloc (inchangé) : *« Évolution par rapport au temps »*

-   Histogramme groupé par date :

    -   Pour chaque période (ex. *01 août*), tu as plusieurs barres
        côte-à-côte, une par opérateur.

    -   Couleurs / séries (légende à droite) :

        -   ONEP = bleu

        -   SODECI = vert

-   Axe Y gradué (0 → 100 dans ta capture), grille horizontale légère.

-   Axe X en dates (les points semblent être mensuels, stockés sous
    forme de "01 \<mois\>").

Interactions visibles

-   Tooltip au survol d'une barre (ou d'un groupe) :

    -   Affiche la date (ex. *« 01 août »*)

    -   Affiche la série + valeur avec un point coloré :

        -   ex. SODECI: 88

-   Repère de catégorie sur l'axe X :

    -   Un petit cartouche sous le graphe reprend la date survolée (*«
        01 août »*).

-   Légende à droite (repérage des couleurs, série par opérateur).

-   Barre d'outils en haut à droite (icônes visibles) :

    -   On voit clairement des icônes de type zoom / zoom+ / zoom- /
        reset (maison) / menu.

    -   👉 Ça indique que le graphe supporte au minimum navigation/zoom
        et reset, et souvent un menu d'actions (export, etc.) selon la
        lib utilisée.

**2) Onglet Camembert**

Contenu attendu

-   Même titre : *« Évolution par rapport au temps »*

-   Camembert à 2 parts (dans ton exemple) :

    -   Part bleue : 48.2% (ONEP)

    -   Part verte : 51.8% (SODECI)

-   Légende à droite identique (couleurs + noms des opérateurs).

Ce que cela signifie (fonctionnellement)

-   Le camembert représente une répartition en pourcentage par opérateur
    sur le périmètre filtré.

-   Concrètement, la page calcule un agrégat par opérateur (souvent une
    moyenne ou une somme sur la période sélectionnée), puis le normalise
    à 100% pour afficher les parts.

Interactions attendues (déductibles de l'UI)

-   Pas de tooltip visible sur ta capture, mais sur ce type de
    composant, on retrouve généralement :

    -   survol d'une part → highlight + tooltip (nom + % / valeur).

-   Légende présente (au minimum informative).

*(Je reste prudent : le survol/tooltip sur camembert n'est pas montré
sur ta capture, contrairement aux deux autres.)*

**3) Onglet Courbe**

Contenu attendu

-   Courbe temporelle multi-séries (une par opérateur) avec remplissage
    (area) :

    -   Ligne bleue (ONEP)

    -   Ligne verte (SODECI)

    -   Zone remplie translucide sous la/les courbes

-   Axe Y (0 → 100), axe X en repères temporels (ex. *juil. 21*, *2022*,
    *juil. 22*, *2023*).

Interactions visibles

-   Tooltip au survol d'un point temporel :

    -   Date affichée (ex. *« 01 déc. »*)

    -   Série + valeur :

        -   ex. ONEP: 66 (avec point bleu)

-   Crosshair vertical (ligne verticale pointillée) :

    -   Marque précisément la position temporelle survolée.

-   Cartouche de date en bas sur l'axe X (ex. *« 01 déc. »*).

-   Barre d'outils en haut à droite :

    -   mêmes icônes (zoom, zoom+/-, reset "maison", menu) → indique
        zoom/pan/reset.

**4) Comportement global des tabs (ce qu'on voit/attend)**

-   Les 3 tabs pilotent la même donnée filtrée :

    -   Courbe = évolution temporelle continue

    -   Histogramme = mêmes valeurs mais "comparaison par période"

    -   Camembert = répartition (parts %) par opérateur sur le scope
        filtré

-   La légende reste à droite sur les 3.

-   Le tooltip est clairement actif sur courbe et histogramme (visible
    sur tes captures).

**[Description détaillée des visualisations]{.mark}**

**1) Camembert (onglet "camembert") --- contenu & interactions exactes**

Ce qui est affiché (statique)

-   Titre : « Évolution par rapport au temps »

-   Camembert à 2 parts (dans ton exemple) :

    -   48.2% (part bleue)

    -   51.8% (part verte)

-   Légende à droite (couleurs → opérateurs) :

    -   ONEP (bleu)

    -   SODECI (vert)

Tooltip (au survol) --- ce que ça montre exactement

-   Quand tu survoles une part, un tooltip apparaît au centre du
    camembert (style "badge" arrondi).

-   Le tooltip affiche le nom de l'opérateur + une valeur numérique (et
    pas le %), par ex. :

    -   ONEP: 46.5

    -   SODECI: 49.96

-   Le % reste affiché sur la part (48.2% / 51.8%) en même temps que le
    tooltip.

Effet visuel au hover

-   La part survolée est mise en avant, et l'autre part paraît
    légèrement atténuée (effet "focus").

[Conclusion fonctionnelle :]{.underline}

-   Le camembert représente une répartition en %, mais le tooltip donne
    la valeur agrégée utilisée pour calculer cette répartition (souvent
    moyenne ou score agrégé selon l'indicateur/période).

**2) Histogramme (onglet "Histogramme") --- contenu & interactions
exactes**

Ce qui est affiché (statique)

-   Histogramme groupé par période (barres côte-à-côte à une même date).

-   Axe X : repères temporels (mois/années), ex. juil. 21, 2022, juil.
    22, 2023

-   Axe Y : 0 → 100 (grille horizontale)

-   Légende à droite : opérateurs (bleu/vert), identique aux autres tabs

-   Barre d'outils en haut à droite (icônes zoom/reset/menu visibles)

Tooltip (au survol) --- ce que ça montre exactement

-   Au survol d'une barre :

    -   Un tooltip apparaît avec en-tête la date (ex. 01 nov.)

    -   Puis une ligne avec :

        -   un point de couleur (couleur de la série)

        -   SODECI: 44 (exemple sur ta capture)

-   Le tooltip semble lié à la barre exacte survolée (une série à la
    fois), pas un tooltip "multi-séries" global.

Mise en évidence de la période survolée

-   On voit un highlight vertical (une bande/zone pâle) qui marque la
    période active sur l'axe X (effet de focus sur la colonne
    temporelle).

**3) Règles d'implémentation "fidèles" (si tu reconstruis)**

Pour reproduire exactement ce comportement :

-   Camembert :

    -   afficher % sur les parts

    -   tooltip central : label + valeur

    -   dimmer les autres parts au hover

-   Histogramme :

    -   tooltip avec date + (série, valeur) de la barre survolée

    -   ajouter un band highlight vertical sur la catégorie X

-   Conserver la légende à droite sur les 3 modes

-   Conserver les icônes d'actions en haut à droite (zoom/reset/menu)

**[Bouton « se connecter »]{.mark}**

Affiche fenêtre de connexion sous forme de modal de connexion

**1) Comportement global (overlay + modal)**

-   **Overlay** : la page derrière est **assombrie** (fond gris/noir
    semi-transparent) et reste visible.

-   **Modal centré** : une carte blanche au centre de l'écran, au-dessus
    de l'overlay.

-   Le modal est **au-dessus du hero** (on voit le grand titre
    derrière).

**2) En-tête du modal (branding)**

Dans la partie haute du modal :

-   **Logo + identité** AfWASA/AAEA (logo + textes en anglais/français).

-   Une ligne de texte : **« Connectez-vous pour continuer »**

**3) Formulaire de connexion**

Form en **2 champs obligatoires** (marqués par un astérisque rouge) :

1.  **Nom utilisateur**

    -   Label : \* Nom utilisateur

    -   Champ input texte

    -   Petite icône à gauche dans le champ (profil/utilisateur)

2.  **Mot de passe**

    -   Label : \* Mot de passe

    -   Champ password

    -   Petite icône "cadenas" à gauche

    -   Icône "œil" à droite (toggle afficher/masquer le mot de passe)

    -   Lien **« Mot de passe oublié »** aligné à droite sous le champ

**4) Pied du modal (actions)**

En bas à droite du modal :

-   Bouton **Fermer** (rouge)

-   Bouton **Se connecter** (bleu)

*(Les boutons sont côte à côte, "Fermer" à gauche, "Se connecter" à
droite.)*

**5) Interactions attendues (standard modal)**

-   Clic sur **Fermer** → ferme le modal, revient à la page.

-   Clic en dehors du modal (sur l'overlay) → souvent ferme aussi (à
    confirmer, mais c'est classique).

-   Touche **ESC** → ferme (souvent).

-   Bouton **œil** → toggle visibilité du mot de passe.

-   **Mot de passe oublié** → redirige vers page ou ouvre un flux reset.

**[Bouton « S'inscrire»]{.mark}**

**[Profil Opérateur]{.mark}**

Voici la structure (sections) de la page "S'inscrire" quand on choisit
le profil Opérateur

La page est un grand formulaire découpé en 3 blocs/cards + un bouton de
validation.

**1) Header / Navbar (commun)**

-   Logo + identité African Water and Sanitation Association
    (AfWASA/AAEA)

-   Menu : Accueil \| Catalogue des indicateurs \| Opérateurs \|
    Benchmark \| Se connecter

-   CTA : S'inscrire (actif) + langue Français

**2) Bloc 1 --- Informations de l'entreprise**

Card principale (fond blanc, bord fin) avec titre de section.

2.1 Upload logo

-   Label : Logo de l'entreprise

-   Bouton : "Cliquer pour importer le logo"

-   Note : "La taille de l'image doit être 400×300 px"

2.2 Champs identité / localisation (grille 2--3 colonnes)

Champs visibles (certains obligatoires marqués par \* rouge) :

-   Nom de l'entreprise \*

-   Sigle de l'entreprise

-   Date de création \*

-   Région de l'Afrique du siège social (select)

-   Pays du siège social \* (select)

-   Ville du siège social \* (input)

-   Numéro de téléphone \*

-   Organisation \* (select)

-   Chiffre d'affaire \* (input "Montant")

-   Devise (select, ex. Euro)

-   Nombre total d'employés hommes \*

-   Nombre total d'employés femmes \*

-   Email \*

-   Site internet

-   Adresse

-   Êtes-vous membre AAEA ? (select)

Cette section sert à enregistrer la fiche opérateur (profil
organisation).

**3) Bloc 2 --- Informations de la personne en charge**

Deuxième card, plus courte, dédiée au contact principal.

Champs :

-   Nom de l'opérateur \* (nom du contact / responsable)

-   Prénoms \*

-   Genre \* (select)

-   Fonction \* (poste du contact)

Cela représente l'administrateur ou le point focal de l'opérateur.

**4) Bloc 3 --- Paramètres de connexion**

Troisième card : création des identifiants.

Champs :

-   Nom utilisateur \*

-   Mot de passe \* (avec icône œil pour afficher/masquer)

-   Confirmer mot de passe \* (avec icône œil)

Section purement auth.

**5) Action finale**

-   Bouton en bas à droite : "Valider votre inscription" (bleu)

Structure "composants" (utile Next.js)

-   SignupOperatorPage

    -   Navbar

    -   CompanyInfoCard (upload + fields)

    -   ContactPersonCard

    -   CredentialsCard

    -   SubmitBar / SubmitButton

**[Profil Abonné]{.mark}**

**C'est un parcours en étapes (wizard).**

**[ETAPE 1]{.mark}**

1\) Header / Navbar (commun)

2\) Bandeau de page

-   Titre en haut : « PARCOURS INSCRIPTION UN ABONNÉ »

-   Fine ligne bleue de séparation sous le titre

3\) Wizard / Stepper (barre d'étapes)

Une barre horizontale en 3 étapes, style "chevrons" :

1.  Choix de la formule (étape active, fond bleu)

2.  Identification (inactive, gris)

3.  Récapitulatif (inactive, gris)

L'étape active est bien (1) choix de la formule.

4\) Contenu de l'étape 1 : Choix de la formule (cards)

Dans une grande zone blanche (container), tu as 3 cartes d'offres
alignées (layout 3 colonnes desktop) :

Carte 1 --- FORMULE SILVER

-   Prix : 75 €

-   Sous-texte : "Formule adaptée à votre besoin"

-   Style : fond sombre/bleu nuit, texte blanc (elle semble "mise en
    avant" ou sélectionnée par défaut)

Carte 2 --- FORMULE GOLD

-   Prix : 100 €

-   Sous-texte identique

-   Style : carte claire

Carte 3 --- FORMULE BRONZE

-   Prix : 50 €

-   Sous-texte : "Formule Bronze adaptée à votre besoin"

-   Style : carte claire

On comprend que l'utilisateur doit sélectionner une formule avant de
continuer.

5\) Actions (bas de page)

En bas à droite de la zone :

-   Bouton Retour (rouge / contour rouge)

-   Bouton Continuer (bleu)

Comportement attendu du parcours

-   Sélection formule (clic sur une card) → stocke plan =
    bronze\|silver\|gold

-   Continuer → passe à l'étape 2) Identification

-   Retour → revient à la page précédente (ou ferme le wizard)

**[ETAPE 2]{.mark}**

Étape 2 --- Identification (Wizard Abonné)

A\) Section 1 --- Informations personnelles

Formulaire en grille (3 colonnes desktop).\
Règle : astérisque rouge = obligatoire.

A1) Identité (obligatoires)

-   ✅ \* Prénom (input)

-   ✅ \* Nom (input)

-   ✅ \* Genre (select : Homme / Femme)

A2) Organisation (mix obligatoire / optionnel)

-   ✅ \* Type d'organisation (select)\
    Options vues : Société d'Eau, Société d'Assainissement, Société
    d'Eau et Assainissement, ONG/Association/OI, Université,
    Établissement de recherche, Étudiant, Institution de Financement...

-   ⭕ Organisation (input) --- *sans astérisque → optionnel*

-   ⭕ Fonction (input) --- *optionnel*

A3) Localisation (obligatoires + règles dynamiques)

-   ✅ \* Continent (select) --- *obligatoire*\
    Règle dynamique : liste dynamique, pas seulement Afrique (tu pourras
    ajouter d'autres continents).

-   ✅ \* Pays de fonction (select) --- *obligatoire*\
    Règle dynamique : dépend du continent (liste filtrée par continent).

-   ⭕ Nationalité (select) --- *optionnel*\
    Règle : indépendante du Pays de fonction (non liée).\
    (Dans ta capture : "Ivoirienne", donc référentiel
    "nationalités/démonymes".)

A4) Contact (obligatoires)

-   ✅ \* Numéro de téléphone (input tel)

-   ✅ \* Email (input email)

A5) Profil abonné / critères (obligatoire vs optionnel)

-   ✅ \* Age (select)\
    Options vues : 0--25 ans, 26--35 ans, +35 ans

-   ✅ \* Êtes-vous membre AAEA ? (select : Oui / Non)

    -   Règle dynamique (conditionnelle) :\
        Si Oui → afficher 2 champs supplémentaires obligatoires :

        -   ✅ \* Type membre AAEA (select)\
            Options vues : Membre individuel, Membre actif, Membre
            affilié

        -   ✅ \* Code matricule (input)

    -   Si Non → ces deux champs doivent être cachés (ou désactivés +
        non requis).

A6) Champs optionnels de complément (optionnels)

-   ⭕ Site internet (input) --- optionnel

-   ⭕ Adresse (input) --- optionnel

B\) Section 2 --- Informations de connexion

Champs selon astérisque + règle mot de passe

-   ✅ \* Nom utilisateur (input) --- obligatoire

-   ✅ \* Mot de passe (password + icône œil) --- obligatoire

-   ⭕ confirmer mot de passe (password + icône œil)\
    Règle métier (ta note) :

    -   devient obligatoire dès que "Mot de passe" est saisi

    -   et doit être strictement identique au mot de passe (validation).

Donc : pas d'astérisque affiché, mais obligation conditionnelle.

C\) Actions (bas de page)

-   Bouton Retour (rouge contour)

-   Bouton Continuer (bleu contour)\
    Comportement attendu : désactiver ou bloquer si champs obligatoires
    non valides.

Règles dynamiques récapitulées (toutes)

1.  Continent → Pays de fonction (lié)

    -   changement Continent ⇒ recharger pays, reset Pays de fonction

    -   Pays de fonction désactivé tant que continent non choisi (UX)

2.  Nationalité indépendante

    -   pas liée au continent ni au pays de fonction

3.  Membre AAEA = Oui ⇒ champs additionnels

    -   afficher + rendre obligatoires : Type membre AAEA, Code
        matricule

    -   Membre AAEA = Non ⇒ masquer + non requis

4.  Confirmation mot de passe

    -   obligatoire après saisie du mot de passe

    -   doit matcher exactement

**[ETAPE 3]{.mark}**

Voici la structure de l'étape 3 --- "Récapitulatif" (après validation de
l'étape 2) :

0\) Contexte UI (haut de page)

-   Navbar (logo + menu) identique aux autres pages

-   Titre : PARCOURS INSCRIPTION D'UN ABONNÉ

-   Stepper 3 étapes :

    1.  Choix de la formule (fait)

    2.  Identification (fait)

    3.  Récapitulatif (active)

1\) Section A --- "Information personnelle" (card récap)

Un bloc central (card) qui affiche en lecture seule les données saisies
à l'étape 2 sous forme de table key/value (2 colonnes).

Contenu affiché (lignes visibles)

-   Prénom → valeur

-   Nom → valeur

-   Email → valeur

-   Adresse → valeur

-   Âge → valeur (ex. "0 -- 25 ans")

-   Fonction → valeur

-   Genre → valeur

-   Numéro de téléphone → valeur

-   Êtes-vous membre AAEA ? → Oui/Non

Champs conditionnels (si membre AAEA = Oui)

-   Code matricule → valeur

-   Type membre AAEA → valeur

Organisation / localisation

-   Organisation → valeur

-   Type d'organisation → valeur

-   Autre type d'organisation → valeur *(même si souvent vide, la ligne
    existe)*

-   Pays → valeur *(dans ta capture libellé "pays")*

-   Continent → valeur

-   Nationalité → valeur

📌 Règle UI : toutes les lignes sont affichées comme un récapitulatif
"facture/fiche", pas de champs éditables ici.

2\) Section B --- "Package selectionné" (card récap formule)

Sous le récap "Information personnelle", une seconde card plus petite :

-   Titre : Package selectionné

-   Tableau key/value :

    -   Nom → FORMULE SILVER / GOLD / BRONZE

    -   Montant → 75 € / 100 € / 50 €

3\) Actions (bas à droite)

-   Bouton Retour (gris/contour) : revient à l'étape 2 (pour corriger)

-   Bouton Valider (bleu plein) : soumission finale de l'inscription

Comportement attendu (fonctionnel)

1.  Retour

    -   revient à l'étape 2 en conservant les valeurs saisies (state
        persisté)

2.  Valider

    -   crée le compte abonné + profile (et rattache la formule choisie)

    -   applique les règles :

        -   si membre AAEA = Oui ⇒ typeMembreAAEA + codeMatricule
            doivent exister

        -   sinon ⇒ ces champs sont ignorés / null

    -   après succès : redirection probable vers "Se connecter" ou une
        page "Inscription validée" (à confirmer par capture)

Structure "composants" (Next.js)

-   RegisterSubscriberStep3Page

    -   Stepper(current=3)

    -   PersonalInfoSummaryCard (table key/value)

    -   SelectedPackageCard (nom, montant)

    -   WizardActions (Retour, Valider)

[Je vais décrire précisément le flow "Valider → email → paiement
Stripe", puis te proposer l'architecture Next.js/Prisma + le modèle de
données + les endpoints et webhooks nécessaires pour afficher le
checkout Stripe avec le bon plan et enregistrer le paiement.]{.mark}

Parfait --- tes captures montrent clairement le flow attendu après
"Valider" à l'étape 3 :

1.  Popup de confirmation "Êtes-vous prêt ?" (Annuler / Confirmer)

2.  Si Confirmer → écran Succès + message "Veuillez consulter votre
    mail"

3.  Dans le mail : un lien qui ouvre Stripe (checkout) pré-rempli avec :

    -   le plan (Silver/Gold/Bronze)

    -   le montant

    -   le débit/paiement

4.  Après paiement Stripe : retour appli + mise à jour statut abonnement

Ci-dessous la spécification technique complète (Next.js + Prisma +
Stripe).

1\) UI/UX exact à l'étape 3 (Valider)

A. Confirmation (avant soumission)

-   Au clic Valider → popup type "confirm"

    -   Titre : Êtes-vous prêt ?

    -   Boutons : Annuler (ferme) / Confirmer (déclenche le submit
        final)

-   Tant que le submit tourne : bouton Confirmer disabled + loader
    (recommandé)

B. Écran "Succès" (après submit)

-   Grand ✅ vert

-   Titre : Succès

-   Sous-titre : Opération réussie

-   Texte : "Votre opération a été effectuée avec succès" + "Veuillez
    consulter votre mail"

-   Bouton : Aller sur la page d'accueil

Important : cet écran s'affiche même avant paiement, car le paiement
arrive ensuite via le mail (Stripe).

2\) Fonctionnel "Valider" (ce que doit faire le backend)

Au clic Confirmer (étape 3), le serveur doit :

1.  Créer le compte abonné (user + profil)

2.  Créer une "subscription" en statut PENDING_PAYMENT

3.  Générer un lien Stripe Checkout (session) avec le bon prix/plan

4.  Envoyer un email contenant ce lien Stripe

5.  Retourner OK → frontend affiche l'écran succès

3\) Stripe : la bonne approche "plan + montant"

Tu as 2 options (je te recommande la 1) :

Option 1 (recommandée) --- Stripe Products/Prices

-   Dans Stripe, tu crées :

    -   Product: "Abonnement Benchmarking"

    -   Prices:

        -   "Bronze 50€" (price_id_xxx)

        -   "Silver 75€" (price_id_yyy)

        -   "Gold 100€" (price_id_zzz)

-   Avantage : zéro risque de mismatch montant/plan, Stripe gère tout.

Option 2 --- Montant dynamique

-   Tu passes un montant au checkout (payment_intent_data / line_items
    "price_data")

-   À éviter pour un abonnement fixe (plus d'erreurs possibles).

4\) Schéma de données minimal (Prisma)

Tables clés

-   User (auth)

-   SubscriberProfile (infos perso étape 2)

-   Plan (Bronze/Silver/Gold + priceId Stripe)

-   Subscription (lien user + plan + statut)

-   Payment (historique paiements / sessions Stripe)

Statuts recommandés

-   SubscriptionStatus : PENDING_PAYMENT \| ACTIVE \| CANCELED \|
    PAST_DUE

-   PaymentStatus : CREATED \| SUCCEEDED \| FAILED \| EXPIRED

Champs Stripe indispensables

-   stripeCustomerId sur User (ou profil)

-   stripeCheckoutSessionId sur Payment

-   stripeSubscriptionId si tu fais un abonnement récurrent Stripe

-   stripePaymentIntentId si paiement one-shot

5\) API / routes Next.js (App Router)

5.1 Finaliser inscription (étape 3)

POST /api/register-subscriber/confirm

Body :

-   wizardToken (ou payload complet si tu n'as pas de session)

-   planCode (BRONZE/SILVER/GOLD)

Serveur :

-   validate data

-   create user + profile

-   create subscription PENDING_PAYMENT

-   create stripe checkout session

-   send email with URL

-   return { ok: true }

5.2 Page de retour Stripe

-   GET /billing/success?session_id=\...

-   GET /billing/cancel?\...

Même si l'utilisateur ne revient pas, le webhook doit activer
l'abonnement.

6\) Webhooks Stripe (OBLIGATOIRE)

C'est le point critique : ne jamais activer l'abonnement uniquement côté
frontend.

À écouter :

1.  checkout.session.completed

    -   Vérifier session.payment_status === \"paid\"

    -   Retrouver la subscription interne via metadata.subscriptionId

    -   Passer Subscription → ACTIVE

    -   Marquer Payment → SUCCEEDED

2.  (optionnel) checkout.session.expired

    -   Payment → EXPIRED

    -   Subscription reste PENDING_PAYMENT (ou CANCELED selon règle)

3.  (si abonnement récurrent) invoice.paid, invoice.payment_failed

    -   Maintenir ACTIVE / passer PAST_DUE

✅ Astuce indispensable : mettre dans Stripe Checkout metadata :

-   subscriptionId

-   userId

-   planCode

7\) Contenu attendu du mail

Objet : Finaliser votre abonnement Benchmarking -- Paiement sécurisé

Corps :

-   Message : "Votre compte a été créé. Cliquez pour payer et activer
    votre abonnement."

-   Bouton/lien : Payer maintenant

-   Le lien doit être le session.url Stripe (Checkout Hosted Page)

Infos visibles dans le mail (recommandé) :

-   Formule : Silver/Gold/Bronze

-   Montant : 75€ / 100€ / 50€

8\) Ce que Stripe doit afficher (page checkout)

Dans Stripe Checkout, l'utilisateur doit voir :

-   Nom produit (ex: "Abonnement Benchmarking")

-   Le plan (Silver/Gold/Bronze)

-   Montant

-   Devise

-   Email (pré-rempli si possible)

-   Paiement carte / méthodes locales si activées

9\) Règles métier importantes (pour coller au site actuel)

-   L'écran "Succès" apparaît avant paiement → donc ton "succès"
    signifie :\
    ✅ compte créé + email envoyé

-   Tant que paiement non effectué :

    -   l'accès aux contenus "réservé aux membres" reste bloqué

    -   subscription = PENDING_PAYMENT

-   Dès webhook paid :

    -   subscription = ACTIVE

    -   droits activés (RBAC)

10\) TODO reconstruction (exact, dev-ready)

A. Back-office Stripe

-   Créer Products/Prices Bronze/Silver/Gold

-   Stocker priceId dans table Plan

B. Backend (Next.js + Prisma)

-   Modèles Prisma (User/Profile/Plan/Subscription/Payment)

-   Endpoint POST /api/register-subscriber/confirm

-   Service Stripe : create customer (si absent) + create checkout
    session

-   Service email : envoyer lien checkout

C. Webhooks

-   Endpoint /api/stripe/webhook (raw body)

-   Gérer checkout.session.completed + expired

-   Update DB (subscription/payment)

D. Frontend wizard étape 3

-   Popup confirmation "Êtes-vous prêt ?"

-   Appel API confirm

-   Écran "Succès" conforme + bouton "Aller sur la page d'accueil"

E. Post-paiement

-   Pages /billing/success et /billing/cancel

-   Relecture statut abonnement côté app (sécurité)

**[\
SECTION ADMINISTRATION]{.mark}**

**[Création menu administration]{.mark}**

**Structure complète :**

1.  **Tableau de bord** (/admin)

2.  **Utilisateurs** ▼ (sous-menu)

    -   Abonnés (/admin/subscribers)

    -   Opérateurs (/admin/operators)

3.  **Catégories des opérateurs** (/admin/operator-categories)

4.  **Indicateurs** ▼ (section)

    -   Familles d\'indicateurs (/admin/kpi-families)

    -   Indicateurs (/admin/kpis)

    -   Données des indicateurs (/admin/kpi-values)

5.  **Paramétrage** ▼ (sous-menu)

    -   Page accueil (/admin/settings/home)

    -   Formules abonnements (/admin/settings/formulas)

    -   Localisations (/admin/settings/locations)

    -   Administrateurs (/admin/settings/admins)

**Fonctionnalités de chaque page :**

**1. Abonnés (/admin/subscribers)**

-   Liste des abonnés avec recherche

-   Filtres par statut

-   Cartes de statistiques (Total, Actifs, En attente, Suspendus)

-   Actions : Modifier, Supprimer

-   Gestion des plans abonnement (Gold, Silver, Bronze) doit être
    modifiable

**2. Opérateurs (/admin/operators)**

-   Liste complète des opérateurs

-   Recherche par nom, code, ville, email

-   Filtres par statut et pays

-   Statistiques en temps réel

-   Actions : Modifier, Supprimer

**3. Catégories des opérateurs (/admin/operator-categories)**

-   Création/Modification de catégories

-   Cards avec nombre d\'opérateurs

-   Support bilingue (EN/FR)

-   Icônes personnalisées

**4. Familles d\'indicateurs (/admin/kpi-families)**

-   Gestion des familles de KPI

-   Ordre d\'affichage personnalisable

-   Compteur de KPIs par famille

-   Icônes descriptives

**5. Indicateurs (/admin/kpis)**

-   Liste complète des KPIs

-   Type : CALCULATED ou DIRECT

-   Formules pour les KPIs calculés

-   Unités et définitions bilingues

-   Activation/Désactivation

-   Filtres par type et famille

**6. Données des indicateurs (/admin/kpi-values)**

-   Saisie des valeurs par opérateur

-   Workflow de validation (Pending → Valid/Rejected)

-   Filtres par année, période, statut

-   Historique des validations

**7. Page accueil (/admin/settings/home)**

-   Configuration du site (nom, slogan, description)

-   Paramètres du slider Hero

-   Informations de contact

-   Mode automatique/manuel

**8. Formules (/admin/settings/formulas)**

-   Création de formules de calcul

-   Variables avec descriptions

-   Code couleur pour les expressions

-   Support bilingue

**9. Localisations (/admin/settings/locations)**

-   Gestion des pays et régions

-   Entrée simplifiée (séparée par virgule)

-   Statistiques (total pays, régions totales, moyennes)

-   Interface visuelle avec cartes

**10. Administrateurs (/admin/settings/admins)**

-   Gestion des administrateurs

-   Rôles : Super Admin, Admin, Éditeur

-   Statuts : Actif, En attente, Inactif

-   Dernière connexion

-   Protection du dernier Super Admin

**Design Cohérent**

-   **Couleurs charte AfWASA / AAEA** :

    -   Bleu Nuit (#2D338F)

    -   Vert Menthe (#039A5A)

    -   Bleu Ciel (#00AEEF)

-   **Interface moderne** : Cards, Dialogs, Tables, Badges

-   **Responsive** : Adapté mobile et desktop

-   **Navigation fluide** : Sidebar avec sous-menus extensibles

**Qualité du code**

-   ESLint : 0 erreurs ✓

-   TypeScript strict ✓

-   Composants réutilisables ✓

-   Gestion d\'état avec hooks ✓

-   Simulations de données pour démonstration ✓

**Structure globale de l'interface admin (layout)**

-   Header (barre du haut)

    -   Logo / nom (à gauche) + éventuellement liens rapides (ex.
        "Accueil", "Opérateurs")

    -   Zone utilisateur (avatar + login "admin") à droite → menu compte
        (profil, mot de passe, déconnexion).

-   Sidebar (menu latéral gauche)

    -   Logo + identité visuelle en haut

    -   Entrées de menu groupées (sections)

    -   Groupes repliables/dépliables (chevron) : "Utilisateurs",
        "Paramétrage".

-   Zone contenu (main)

    -   Affiche la page correspondant au menu sélectionné (listes,
        formulaires, tableaux, tabs, etc.).

**Description fonctionnelle de chaque entrée**

**[Recommadation :]{.mark}**

-   Pagination (AJAX)

-   

[Page **"Utilisateurs \> Abonnés"** (interface d'administration)]{.mark}

**1) Objectif de la page**

Gérer le **cycle de vie des abonnés** (personnes inscrites via le wizard
"abonné") :

-   **contrôler** les nouvelles demandes,

-   **valider** ou **rejeter** une inscription,

-   **consulter** les informations d'un abonné,

-   **rechercher** et **filtrer** par statut.

**2) Structure générale (zones de l'écran)**

**A. Menu latéral (contexte)**

-   Rubrique **Utilisateurs**

    -   Sous-menu : **Abonnés** (page actuelle)

    -   Sous-menu : Opérateurs (autre page)

**B. Barre supérieure (top bar)**

-   Liens : "Accueil", "Opérateurs" (navigation globale admin)

-   Zone profil : utilisateur connecté (ex. "admin")

**C. Contenu principal**

1.  **Titre de page** : "Liste des abonnés"

2.  **Zone de recherche** (en haut à droite) : champ "Recherche..." +
    bouton (icône loupe)

3.  **Onglets de statut** :

    -   "En attente de traitement" (par défaut sur la capture)

    -   "Validés"

    -   "Rejetés"

4.  **Tableau** (grille) + message d'état vide si aucun résultat

5.  **Pagination** (bas droite) : précédent, page courante, suivant +
    sélecteur "10 / page"

**3) Onglets (Tabs) : logique métier et filtrage**

**3.1 "En attente de traitement"**

-   Affiche uniquement les abonnés dont le statut = **PENDING** (ou
    équivalent).

-   But : **traiter** les demandes entrantes.

-   Sur ta capture : état vide "Aucun abonnés en attente".

**3.2 "Validés"**

-   Affiche uniquement les abonnés statut = **APPROVED/VALIDATED**.

-   But : consulter, éventuellement suspendre/retirer (si prévu),
    renvoyer mail, etc.

**3.3 "Rejetés"**

-   Affiche uniquement les abonnés statut = **REJECTED**.

-   But : audit/traçabilité + possibilité de "Réactiver" (si prévu).

Interaction attendue : clic sur un onglet ⇒ recharge la table avec **le
filtre de statut** correspondant, en conservant la recherche si elle est
active.

**4) Tableau : colonnes (structure + type de données)**

Les colonnes visibles sur la capture :

1.  **Nom**

    -   texte (ex. "Kanga")

    -   triable (option recommandé)

2.  **Prénoms**

    -   texte (ex. "Alex")

    -   triable

3.  **Email**

    -   texte/email

    -   idéalement unique

4.  **Organisation**

    -   texte (ex. AAE / entreprise / institution)

5.  **Fonction**

    -   texte (ex. Data, Consultant, etc.)

6.  **Formule d'abonnement**

    -   valeur issue de l'étape 1 : **Bronze / Silver / Gold** (+
        montant)

7.  **Actions**

    -   icônes/boutons selon l'onglet (workflow)

Recommandation UI : rendre la ligne cliquable (ou action "Voir") pour
ouvrir la fiche abonné.

**5) Recherche et filtrage**

**Recherche (champ "Recherche...")**

-   Comportement : recherche textuelle sur au moins :

    -   Nom + Prénoms

    -   Email

    -   Organisation

    -   Formule

-   Déclenchement :

    -   soit "Enter"

    -   soit clic sur la loupe

    -   (optionnel) debounce 300--500 ms

**Pagination**

-   Taille par page (10/page sur la capture) : options typiques
    10/25/50/100.

-   Conserve l'état :

    -   statut (tab),

    -   recherche,

    -   page courante.

**6) Actions exactes (par onglet) + règles**

La colonne **Actions** doit être **contextuelle** au statut affiché.

**6.1 Onglet "En attente de traitement"**

Actions attendues :

1.  **Voir / Détails**

    -   ouvre une fiche (modal ou page dédiée) avec toutes les données
        de l'étape 2 + formule choisie.

2.  **Valider**

    -   passe le statut à VALIDÉ

    -   déclenche un email "Compte validé / suite paiement" si votre
        process l'exige.

3.  **Rejeter**

    -   passe le statut à REJETÉ

    -   idéalement demande une **raison de rejet** (obligatoire) pour
        audit.

**Règles métier recommandées**

-   Un abonné **ne peut pas** être validé si :

    -   email manquant ou invalide,

    -   formule non renseignée,

    -   données minimales absentes (Nom, Prénom, Pays/Continent si
        requis).

-   Quand l'admin clique **Valider** :

    -   confirmation (modal "Confirmer la validation ?")

    -   journaliser : qui a validé, date/heure, commentaire.

-   Quand l'admin clique **Rejeter** :

    -   confirmation + raison

    -   journaliser : qui a rejeté, date/heure, raison.

**6.2 Onglet "Validés"**

Actions attendues :

1.  **Voir / Détails**

2.  (Optionnel) **Désactiver / Suspendre**

3.  (Optionnel) **Renvoyer email** (validation/paiement)

4.  (Optionnel) **Réinitialiser mot de passe** (si admin autorisé)

**Règles**

-   Désactivation doit empêcher l'accès aux pages protégées (Benchmark,
    etc.).

-   Historiser tout changement (audit trail).

**6.3 Onglet "Rejetés"**

Actions attendues :

1.  **Voir / Détails** (incluant la raison)

2.  (Optionnel) **Réactiver / Remettre en attente**

    -   statut =\> PENDING (ou VALIDÉ selon politique

**7) États vides et messages**

-   Si aucun enregistrement : afficher un message centré (comme sur ta
    capture) :

    -   "Aucun abonnés en attente" / "Aucun abonné validé" / "Aucun
        abonné rejeté"

-   Conserver en haut la recherche + tabs (pour compréhension).

**8) Règles de validation des données (admin + système)**

Même si l'inscription a déjà des champs obligatoires (asterix), côté
admin il faut revalider :

**Minimum requis pour exister dans la liste**

-   Nom, Prénom, Email, Formule

**Validations recommandées**

-   **Email unique** (pas de doublon)

-   **Format email** correct

-   **Formule** cohérente (Bronze/Silver/Gold + montant)

-   **Statut** parmi {PENDING, VALIDATED, REJECTED}

-   **Traçabilité** :

    -   created_at, updated_at

    -   processed_by, processed_at

    -   rejection_reason si REJECTED

**9) "Détails abonné" (contenu attendu du Voir/Détails)**

Même si non visible ici, la page "Abonnés" doit permettre de consulter :

-   Données perso : Prénom, Nom, Genre, Age, Email, Téléphone, Adresse

-   Organisation : Type d'organisation, Organisation, Fonction

-   Géographie : Continent, Pays de fonction, Nationalité

-   AAEA : Membre AAEA (Oui/Non), Type membre AAEA, Code matricule

-   Abonnement : Formule, Montant, Date d'inscription, Statut paiement
    (si Stripe)

-   Audit : statut + historique (validé/rejeté par qui, quand, pourquoi)

**10) Liens avec Stripe (logique globale)**

Dans votre process, **la validation admin** peut :

-   soit **autoriser** l'abonné à payer (email avec lien Stripe),

-   soit déclencher directement la création d'une **session Stripe
    Checkout** et envoyer le lien.

Statuts utiles côté abonné :

-   registration_status: pending/validated/rejected

-   payment_status: unpaid/pending/paid/failed

-   stripe_checkout_session_id, stripe_customer_id, etc.

[Page **Utilisateurs \> Opérateurs**]{.mark}(interface d'administration)

**spécification fonctionnelle** : structure de page, onglets, colonnes
(par onglet), actions (icônes), règles métier + validations,
comportements (recherche/pagination), et le **workflow de statut**.

**1) Objectif de la page**

Permettre à un **administrateur** de :

-   **Lister** les opérateurs (organisations) inscrits sur la plateforme

-   **Traiter** les demandes : *mettre en attente / valider / rejeter*

-   **Consulter** les détails d'un opérateur (modal "Détail de
    l'opérateur")

-   (Pour les opérateurs **validés**) **gérer l'accès aux données** et
    visualiser le **taux de complétude** des données.

**2) Structure UI de la page (zones / sections)**

**2.1. Layout**

-   **Sidebar gauche** : menu + sous-menu "Utilisateurs" \> "Opérateurs"
    (actif)

-   **Top bar** : (hors scope métier) liens + profil "admin"

-   **Zone principale (content)**

**2.2. Header de page (zone principale)**

-   **Titre** : "Liste des opérateurs"

-   **Champ de recherche** (à droite) :

    -   placeholder : "Recherche..."

    -   bouton icône loupe

**2.3. Onglets (Tabs)**

Trois onglets (toujours visibles) :

1.  **En attente de traitement** (par défaut)

2.  **Validés**

3.  **Rejetés**

Chaque onglet affiche :

-   un **tableau**

-   une **pagination** en bas (précédent / page courante / suivant + "10
    / page")

**3) Tableau : colonnes et contenu (par onglet)**

**3.1. Onglet En attente de traitement**

**Colonnes affichées :**

1.  **Sigle**

2.  **Nom de l'entreprise**

3.  **Catégorie**

4.  **Matricule**

5.  **Membre** (Oui/Non)

6.  **Nombre d'employés**

7.  **Souscrit le** (date ou "-" si non défini)

8.  **Actions**

**État vide :**

-   Message au centre du tableau quand aucun résultat (ex: "Aucun
    opérateur en attente" --- à harmoniser)

**3.2. Onglet Rejetés**

**Colonnes affichées :**

1.  **Sigle**

2.  **Nom de l'entreprise**

3.  **Catégorie**

4.  **Matricule**

5.  **Membre**

6.  **Nombre d'employés**

7.  **Souscrit le** (souvent présent avec timestamp)

8.  **Actions**

Différence majeure : pas d'actions "Valider/Rejeter". On voit surtout
**Remise en attente** + **Détails**.

**3.3. Onglet Validés**

**Colonnes affichées :**

1.  **Sigle**

2.  **Nom de l'entreprise**

3.  **Catégorie**

4.  **Matricule**

5.  **Membre**

6.  **Nbre d'employés**

7.  **Données** (barre + %)

8.  **Accès aux données** (switch)

9.  **Actions**

**Données (barre + %)**

-   Indique la **complétude** des données de l'opérateur (ex : 32%, 48%,
    49%, 0%).

-   Recommandation de calcul :\
    progress = (nb_indicateurs_renseignés / nb_indicateurs_attendus) \*
    100, arrondi.

**Accès aux données (switch)**

-   Deux états visibles :

    -   **Accès** (switch activé)

    -   **Non accès** (switch désactivé)

**4) Actions (icônes), effets et règles**

**4.1. Actions disponibles (selon onglet)**

**A) Onglet En attente**

Icônes à droite (colonne Actions) :

1.  ✅ **Valider** (tooltip "Valider")

2.  👁 **Détails** (tooltip "Détails")

3.  🗑 **Rejeter** (tooltip "Rejeter")

**B) Onglet Validés**

1.  ↩ **Remise en attente** (tooltip "Remise en attente")

2.  👁 **Détails**

**C) Onglet Rejetés**

1.  ↩ **Remise en attente**

2.  👁 **Détails**

**5) Règles métier / workflow de statut**

**5.1. Statuts**

-   **PENDING** = En attente de traitement

-   **APPROVED** = Validé

-   **REJECTED** = Rejeté

**5.2. Transitions autorisées**

-   **PENDING → APPROVED** (action : ✅ Valider)

-   **PENDING → REJECTED** (action : 🗑 Rejeter)

-   **APPROVED → PENDING** (action : ↩ Remise en attente)

-   **REJECTED → PENDING** (action : ↩ Remise en attente)

**5.3. Champs dates (recommandés)**

-   submitted_at : date de soumission (affichable dans "Souscrit le" si
    c'est ça)

-   approved_at : date de validation

-   rejected_at : date de rejet

-   status_updated_at : dernière mise à jour

**6) Modal "Détail de l'opérateur" (au clic 👁)**

**6.1. Déclencheur**

-   Clic sur l'icône **👁 Détails** (dans n'importe quel onglet)

**6.2. Comportement**

-   Ouverture d'une **fenêtre latérale / modal** intitulée **"Détail de
    l'opérateur"**

-   Section interne : **"Informations de l'entreprise"**

-   Zone "Logo" (preview / placeholder)

-   Bouton **Fermer** (bas droite)

**6.3. Champs affichés (d'après l'écran)**

-   **Nom de l'entreprise**

-   **Sigle de l'entreprise**

-   **Email**

-   **Téléphone**

-   **Site internet** (lien)

-   **Adresse**

-   **Membre** (Oui/Non)

-   **Matricule**

-   **Type d'organisation**

-   **Autre type d'organisation**

Bonnes pratiques : si un champ est vide, afficher "---" (au lieu de
blanc), et rendre les liens (site) cliquables.

**7) Règles de validation (données opérateur)**

Même si l'écran actuel est surtout "lecture + workflow", voici les
validations nécessaires (côté backend) pour garantir la qualité :

**7.1. Champs "Entreprise"**

-   **Nom de l'entreprise** : obligatoire, min 2 caractères

-   **Sigle** : recommandé (ou obligatoire selon règle), max 20--30
    caractères

-   **Email** : obligatoire, format email valide, unique

-   **Téléphone** : recommandé/obligatoire (selon contexte), format
    E.164 conseillé

-   **Site internet** : optionnel, URL valide si fourni

-   **Adresse** : optionnel (ou obligatoire si requis)

-   **Nombre d'employés** : entier ≥ 0 (ou ≥1 si obligatoire)

**7.2. Membre / Matricule**

-   **Membre = Oui** ⇒ **Matricule obligatoire**

-   **Membre = Non** ⇒ Matricule vide autorisé (afficher \-\--)

**7.3. Catégorie / Type d'organisation**

-   **Type d'organisation** : obligatoire (liste contrôlée)

-   **Autre type d'organisation** : obligatoire uniquement si "Type
    d'organisation = Autre"

-   **Catégorie** : idéalement obligatoire (sinon la colonne reste vide
    comme on le voit)

**8) Règles spécifiques "Validés"**

**8.1. Accès aux données (switch)**

-   **Condition minimale** : opérateur **APPROVED**

-   **Effet** :

    -   ON ⇒ l'opérateur peut accéder aux écrans / API de saisie ou
        consultation des données (selon votre logique produit)

    -   OFF ⇒ accès refusé (UI + API)

-   Recommandé : tracer data_access_granted_by, data_access_granted_at

**8.2. Données (%)**

-   Le % doit être recalculé automatiquement à chaque :

    -   ajout/modification de "Données des indicateurs"

    -   changement de périmètre attendu (ex : nouveaux indicateurs
        obligatoires)

-   Affichage : 0% ... 100% + barre

**9) Recherche + pagination (comportement attendu)**

**9.1. Recherche**

-   S'applique **au tab actif**

-   Filtre "contains" (insensible à la casse) sur :

    -   sigle

    -   nom entreprise

    -   email

    -   matricule

-   Déclenchement :

    -   soit "live" (debounce 300--500ms)

    -   soit au clic loupe / Enter

**9.2. Pagination**

-   Taille page : par défaut **10 / page**

-   Contrôles : précédent / page courante / suivant

-   Recommandé : conserver page et query dans l'URL (UX admin)

**10) Confirmations & notifications (à spécifier)**

Sur tes captures, on voit des tooltips, mais pas forcément les
confirmations. Pour un admin "safe", je recommande :

-   ✅ **Valider** : confirmation ("Valider cet opérateur ?") + toast
    succès

-   🗑 **Rejeter** : confirmation + **motif de rejet** (champ
    obligatoire) + toast

-   ↩ **Remise en attente** : confirmation (car ça retire un statut)

-   Switch **Accès aux données** : confirmation rapide ("Accorder
    l'accès ? / Retirer l'accès ?")

Et dans tous les cas :

-   journaliser l'action (audit log) : qui, quoi, quand, ancien statut →
    nouveau statut.

**Comportements UX attendus du menu (important pour le cahier des
charges)**

-   État actif : l'élément sélectionné est surligné (comme "Paramétrage"
    sur ta capture) + sous-menu actif visible.

-   Groupes repliables : clic sur "Utilisateurs" ou "Paramétrage"
    ouvre/ferme ; le groupe reste ouvert quand on navigue dans ses
    sous-pages.

-   Persistance : au refresh, garder (optionnel) le dernier menu actif +
    le scroll du sidebar.

-   Permissions (RBAC) :

    -   Masquer/afficher des entrées selon le rôle (ex. un "Data
        Manager" voit Données, pas Administrateurs)

    -   Bloquer l'accès direct via URL si non autorisé (pas seulement
        cacher le lien).

-   Responsive :

    -   En mobile/tablette : sidebar collapsée (icône "hamburger"),
        overlay, fermeture au clic.

-   Badges (recommandé) :

    -   Compteur "En attente" sur Abonnés/Opérateurs (ex. 12) pour
        accélérer le traitement.

[Page **Catégorie des opérateurs **]{.mark}(interface d'administration)

**1) Objectif de la page**

Permettre aux administrateurs de **gérer la liste des catégories
d'opérateurs** (ex. "Société d'eau", "Société d'assainissement", etc.)
utilisées ensuite pour classifier les **opérateurs** dans la plateforme
Association Africaine de l'Eau et de l'Assainissement.

**2) Sections de la page**

**A. Navigation / Contexte**

-   **Menu latéral gauche**

    -   Entrée active : **Catégorie des opérateurs**

-   **Barre supérieure**

    -   Liens : *Accueil*, *Opérateurs*

    -   Profil connecté : *admin* (icône utilisateur)

**B. En-tête de contenu**

-   Titre : **"Liste des categories des operateurs"**

-   Bouton d'action principal (CTA) : **"Ajouter une catégorie"**

    -   Position : en haut à droite de la zone contenu

    -   Rôle : ouvrir le formulaire de création

**C. Zone liste (tableau)**

-   Un bloc/tableau listant les catégories existantes

-   **État vide** : message **"Aucune donnée"** si aucune catégorie
    n'existe

**3) Tableau : colonnes + comportements**

**Colonnes visibles**

1.  **Nom**

    -   Affiche le nom de la catégorie (par défaut le libellé FR,
        puisque l'UI est en français)

2.  **Actions**

    -   Zone réservée aux actions sur chaque ligne (non visible dans ta
        capture car liste vide, mais attendue fonctionnellement)

**Comportements attendus (standard admin)**

-   **Chargement** : affichage "skeleton" ou spinner pendant le fetch

-   **État vide** : "Aucune donnée"

-   (Optionnel mais recommandé) **Tri** par "Nom" et **pagination** si
    la liste devient grande

**4) Actions : ce que fait chaque bouton**

**4.1 Ajouter une catégorie**

-   Déclencheur : bouton **"Ajouter une catégorie"**

-   Résultat : ouverture d'un **panneau latéral (drawer) à droite** avec
    un overlay sombre

**4.2 Modifier une catégorie (attendue)**

-   Déclencheur : icône/bouton dans la colonne **Actions** d'une ligne

-   Résultat : ouverture du même drawer, **prérempli** avec les valeurs
    existantes

**4.3 Supprimer une catégorie (attendue)**

-   Déclencheur : icône "poubelle" dans **Actions**

-   Résultat : **confirmation** avant suppression (modal "Êtes-vous sûr
    ?")

-   Règle métier recommandée (très importante) :

    -   **Interdire la suppression** si la catégorie est déjà utilisée
        par au moins un opérateur

    -   Message attendu : "Suppression impossible : catégorie utilisée
        par des opérateurs."

**5) Formulaire (drawer) : champs, boutons, validation**

**5.1 Titre du drawer**

-   **Libellé**: "Catégorie d'opérateur" ou "Ajouter une catégorie" /
    "Modifier une catégorie" (si bouton modifier

**5.2 Champs (obligatoires)**

1.  **Titre** *(obligatoire)*

    -   Libellé : \* Titre

    -   Interprétation : **titre en français**

2.  **Titre en anglais** *(obligatoire)*

    -   Libellé : \* Titre en anglais

**5.3 Boutons**

-   **Fermer** (rouge)

    -   Ferme le drawer

    -   Règle UX recommandée : si le formulaire est modifié (dirty),
        demander confirmation : "Quitter sans enregistrer ?"

-   **Valider** (bleu)

    -   Soumet le formulaire

    -   Doit être **désactivé** pendant l'envoi (loading) pour éviter
        les doubles clics

**5.4 Messages d'erreur (constatés)**

Quand l'utilisateur clique "Valider" sans renseigner :

-   Sous **Titre** : **"Veuillez renseigner le titre en français"**

-   Sous **Titre en anglais** : **"Veuillez renseigner le titre en
    anglais"**\
    Et les champs passent en **bordure rouge**.

**5.5 Règles de validation (à formaliser)**

**Validation côté front (immédiate + au submit)**

-   Champs requis : non vides

-   trim() : refuser les valeurs composées uniquement d'espaces

-   Longueur recommandée :

    -   min 2 caractères, max 120 (ou 150) caractères

-   Caractères :

    -   autoriser lettres, chiffres, espaces, tirets, apostrophes

    -   refuser HTML/JS (sécurité)

**Validation côté back (source de vérité)**

-   Unicité recommandée :

    -   titre_fr unique (insensible à la casse) **ou**

    -   couple (titre_fr, titre_en) unique

-   Message recommandé en cas de doublon :

    -   "Cette catégorie existe déjà."

**6) Règles métier / intégrité (recommandées)**

Ces règles rendent l'admin "robuste" et évitent les données incohérentes
:

1.  **Référentiel**

    -   Une "catégorie d'opérateur" est un **référentiel** utilisé dans
        la fiche opérateur.

2.  **Suppression contrôlée**

    -   Si catégorie liée à des opérateurs : **blocage** ou
        **suppression logique** (soft delete) + message explicite.

3.  **Audit**

    -   Logguer : qui a créé/modifié/supprimé + date/heure (utile pour
        traçabilité).

4.  **Droits**

    -   Accès réservé aux rôles admin (ex. ADMIN, SUPER_ADMIN).

**7) Critères d'acceptation (tests rapides)**

-   ✅ En état vide, afficher "Aucune donnée".

-   ✅ Clic "Ajouter une catégorie" → drawer s'ouvre.

-   ✅ Clic "Valider" avec champs vides → erreurs exactes affichées +
    bordures rouges.

-   ✅ Avec champs valides → création OK → la nouvelle ligne apparaît
    dans la table.

-   ✅ Suppression d'une catégorie utilisée → refus + message clair (si
    tu appliques la règle).

[**Page "Famille indicateurs"** (interface d'administration)]{.mark}

**1) Sections (écran & navigation)**

**Emplacement menu**

-   **Sidebar \> Famille indicateurs**

-   Page titre : **"Liste des familles des indicateurs"**

**Composants de la page**

-   **Barre de recherche** (placeholder : "Recherche..." + icône loupe)

-   Bouton primaire : **"Ajouter une famille d'indicateur"**

-   **Tableau** des familles

-   **Pagination** en bas (flèches + n° de page)

**2) Tableau (liste des familles)**

**Colonnes**

1.  **Nom** (FR)

2.  **Name** (EN)

3.  **Description** (texte court / aperçu)

4.  **Indicateur favori**

5.  **Actions** (icônes)

**Recherche**

-   Filtre la liste sur :

    -   Nom (FR)

    -   Name (EN)

    -   Contenu de la description (optionnel selon perf)

    -   (Optionnel) nom de l'indicateur favori

**Pagination**

-   Par défaut : 10 lignes/page (si cohérent avec les autres modules)

-   Navigation : précédent / suivant + page active

**3) Actions (sur la ligne du tableau)**

Dans la colonne **Actions**, on retrouve (d'après tes captures) :

1.  **Voir (👁️)**

-   Ouvre un **panneau modal/side panel** ou une page "Détails" (selon
    ton pattern global).

-   Affiche : Nom FR, Name EN, Description (HTML rendu), Indicateur
    favori (si défini), métadonnées (optionnel).

2.  **Modifier (✏️)**

-   Ouvre le formulaire "Modifier une famille d'indicateur" (modal).

3.  **Supprimer (🗑️)**

-   Affiche une confirmation type popover :

    -   Message : **"Voulez-vous vraiment supprimer !"**

    -   Boutons : **Annuler** / **Supprimer**

4.  **Définir / modifier l'"Indicateur favori"** (inline)

-   Deux états vus dans tes captures :

    -   **État A (non défini)** : un **select** + bouton **"Valider"**
        (ex. ligne IBNET).

    -   **État B (défini)** : affichage en **badge vert** (label de
        l'indicateur) + **icône crayon** pour éditer.

**4) Formulaires (création / édition)**

**4.1 Ajouter une famille d'indicateur (modal)**

Champs (avec \* obligatoires comme sur ta capture) :

-   \* Titre (FR) --- input texte

-   \* Titre en anglais --- input texte

-   \* Description --- éditeur riche (WYSIWYG) avec barre d'outils
    (gras/italique/souligné/listes/undo...)\
    Boutons :

-   **Fermer** (annule)

-   **Valider** (soumet)

**4.2 Modifier une famille d'indicateur (modal)**

-   Même champs que création

-   Préremplissage des données existantes

-   Validation identique

**4.3 Définir / Modifier l'indicateur favori (inline dans le tableau)**

Comportement attendu (tel que vu) :

-   Clic sur **crayon** (ou focus sur le champ) → mode édition :

    -   Champ type **autocomplete** (recherche d'indicateurs)

    -   Liste déroulante proposant des indicateurs (filtrés)

    -   Boutons :

        -   **Annuler** (icône "interdit" / cancel)

        -   **Confirmer** (icône "check")

-   Une fois confirmé :

    -   Afficher l'indicateur favori en **badge vert**

    -   Quitter le mode édition

**5) Validations (UI + serveur)**

**Champs famille**

-   **Titre (FR)** : requis

    -   message style : *"Veuillez renseigner le titre en français"*

-   **Titre (EN)** : requis

    -   message style : *"Veuillez renseigner le titre en anglais"*

-   **Description** : requis (puisqu'elle a \* sur le formulaire)

    -   message : *"Veuillez renseigner la description"* (ou équivalent)

**Indicateur favori**

-   Si l'utilisateur clique "Valider" sans choix :

    -   message : *"Veuillez sélectionner un indicateur"*

-   Contrôle serveur :

    -   l'indicateur choisi doit **exister**

    -   il doit être **rattaché à la même famille** (règle métier clé)

**Contraintes recommandées (robustes)**

-   Longueurs :

    -   Titre FR/EN : 2--150 caractères (ex.)

-   Nettoyage HTML :

    -   la description WYSIWYG doit être **sanitisée** (anti XSS)

**6) Règles métier (logique fonctionnelle)**

1.  **Une famille regroupe plusieurs indicateurs**

    -   Relation : Famille 1---N Indicateurs

2.  **Indicateur favori (optionnel mais unique)**

    -   Une famille peut avoir **0 ou 1** indicateur favori

    -   L'indicateur favori doit appartenir à la famille

    -   Changer l'indicateur favori remplace l'ancien (pas d'historique,
        sauf si tu ajoutes un audit)

3.  **Suppression**

    -   Cas à définir (recommandé) :

        -   Si une famille contient des indicateurs :

            -   soit **interdire** la suppression (message : "Impossible
                de supprimer : famille liée à des indicateurs")

            -   soit **suppression en cascade** (mais risqué)

    -   Toujours demander confirmation (déjà présent)

4.  **Droits d'accès**

    -   Module réservé aux profils **admin/gestionnaire** (cohérent avec
        ton backoffice)

5.  **Feedback utilisateur**

    -   Après création/édition/suppression/définition favori :

        -   toast "Succès" / "Erreur"

    -   Sur erreur serveur :

        -   afficher message lisible + conserver les champs saisis

[**Page "Indicateurs"** (interface d'administration)]{.mark}

**1) Sections (écrans & navigation)**

**1.1 Entrée menu**

-   Menu latéral : **Indicateurs**

-   Contexte : module d'administration pour **créer / gérer** les
    indicateurs utilisés ensuite dans :

    -   la saisie **Données des indicateurs**

    -   la configuration **Indicateur favori** dans **Famille
        indicateurs**

**1.2 Écran principal**

-   Titre page : **Liste des indicateurs**

-   Zone de filtres/commandes (barre supérieure) :

    -   **Recherche...** (champ texte + icône loupe)

    -   **Sélectionner une famille...** (liste déroulante)

    -   Bouton primaire : **Ajouter un indicateur**

**2) Tableau (liste)**

**2.1 Colonnes affichées**

1.  **Nom** (triable, icône de tri)

2.  **Description**

3.  **Familles**

4.  **Mesure**

5.  **Periodicité**

6.  **Visibilité** (icône de filtre)

7.  **Actions** (icônes)

**2.2 États & comportements**

-   **État vide** : message au centre "Aucun indicateur"

-   **Pagination** :

    -   boutons précédent/suivant + numéro de page

    -   sélecteur **10 / page** (taille de page)

-   **Tri** :

    -   au minimum sur **Nom** (asc/desc)

-   **Filtrage** :

    -   par **Famille** via dropdown

    -   par **Visibilité** via filtre colonne (typique : Tous / Visible
        / Masqué)

-   **Recherche** (proposé, cohérent UI) :

    -   recherche texte sur **Nom** et éventuellement **Description**

**3) Actions (sur la liste)**

**3.1 Actions globales (barre supérieure)**

-   **Ajouter un indicateur** : ouvre le **formulaire** (drawer/panneau
    latéral droit)

**3.2 Actions par ligne (colonne "Actions")**

Les icônes sont cohérentes avec celles des autres modules (œil / crayon
/ poubelle).

-   **Voir** (icône œil) : consultation (read-only) dans un panneau ou
    une page détail

-   **Modifier** (icône crayon) : ouverture du formulaire pré-rempli

-   **Supprimer** (icône poubelle) : confirmation puis suppression

**4) Formulaire (ajout / édition)**

**4.1 Présentation**

-   Ouverture en **panneau latéral droit (drawer)**, avec overlay

-   Titre drawer :

    -   **Ajouter un indicateur** (mode création)

    -   **Modifier un indicateur** (mode édition -- à prévoir)

**4.2 Champs visibles sur la capture**

Champs obligatoires (astérisque rouge) :

-   **Titre en français** *(input texte)*

-   **Titre en anglais** *(input texte)*

-   **Description** *(éditeur riche / WYSIWYG)*

Boutons :

-   **Fermer** : ferme sans enregistrer

-   **Valider** : enregistre (create/update)

**4.3 Champs attendus (déduits des colonnes du tableau)**

Ces champs ne sont pas visibles (le drawer a un scroll), mais **sont
nécessaires** pour remplir le tableau :

-   **Famille** *(select : Famille indicateurs)*

-   **Mesure** *(select ou input : unité/mesure)*

-   **Périodicité** *(select : mensuelle / trimestrielle / annuelle...)*

-   **Visibilité** *(toggle : visible/masqué)*

Si votre système veut autoriser un indicateur sans
famille/mesure/périodicité, on peut les rendre optionnels, mais le
tableau devra gérer les valeurs vides.

**5) Validations (UI + serveur)**

**5.1 Validations côté UI (messages observés)**

-   Si **Titre FR** vide → afficher sous le champ : **"Veuillez
    renseigner le titre"**

-   Si **Titre EN** vide → afficher : **"Veuillez renseigner le titre en
    anglais"**

-   **Description** est marquée obligatoire (astérisque) → prévoir un
    message si vide (non visible sur capture)

**5.2 Validations recommandées côté serveur (robustesse)**

-   **Trim + contrôle longueur** :

    -   titres : min 2--3 caractères, max 150 (exemple)

-   **Unicité** (fortement recommandé) :

    -   unique sur **(titreFr)** et/ou **(titreEn)**, ou bien sur un
        **code** si vous en avez un

-   **Intégrité référentielle** :

    -   si **familleId** requis : empêcher l'enregistrement sans famille

-   **HTML Description** :

    -   sanitation (anti-XSS) si vous stockez du HTML issu du WYSIWYG

**6) Règles métier**

**6.1 Relations & dépendances**

-   Un **Indicateur** peut être rattaché à **une Famille d'indicateurs**
    (recommandé : 1 indicateur → 1 famille).

-   Un **Indicateur** peut être sélectionné comme **Indicateur favori**
    d'une famille (vu dans le module "Famille indicateurs").

    -   Donc : avant de supprimer un indicateur, vérifier s'il est
        utilisé comme favori.

**6.2 Suppression (règles de sécurité)**

-   **Interdire la suppression** si :

    -   l'indicateur est **favori** d'au moins une famille

    -   l'indicateur possède déjà des **Données des indicateurs**
        (historique)

-   Alternative si vous voulez autoriser :

    -   suppression logique (**archivage**) via isActive=false ou
        deletedAt

    -   et masquer en front (tout en conservant l'historique)

**6.3 Visibilité**

-   Si **Visibilité = masqué** :

    -   l'indicateur n'apparaît plus dans les sélecteurs "publics" /
        saisie de données (selon votre logique)

    -   mais reste visible dans l'admin si filtre "Tous" activé

**6.4 Périodicité**

-   La **périodicité** pilote (recommandé) :

    -   les périodes proposées dans la saisie
        (mensuel/trimestriel/annuel)

    -   les contrôles d'exhaustivité (ex : une donnée attendue par mois)

**6.5 Mesure**

-   La **mesure** (unité) doit être cohérente avec les valeurs saisies :

    -   ex : %, m3, jours, XOF, km, etc.

-   Option avancée (si besoin) : stocker un **type de valeur** (number,
    percent, currency, ratio) pour valider automatiquement les entrées.

[**Page "Données des Indicateurs"** (interface d'administration)]{.mark}

**1) En-tête de page**

-   **Titre de page** : *Liste des données*

-   **Bouton global** : **Réinitialiser**

    -   Rôle : remettre les filtres à leurs valeurs par défaut (*Tous*,
        année par défaut, etc.).

**2) Barre de filtres (zone de recherche)**

Objectif : **cadrer le périmètre** des données affichées (qui / quoi /
quand).

**a) Filtre Entreprise**

-   Type : **dropdown avec recherche** + liste scrollable

-   Valeurs : "Tous" + liste d'entreprises/opérateurs (ex. ERANOVE,
    SONES, ONEP, SODECI, etc.)

-   Effet attendu : filtre toutes les listes (tabs) à l'entreprise
    sélectionnée.

**b) Filtre Famille d'indicateur**

-   Type : **dropdown avec recherche**

-   Valeurs : "Tous" + familles (ex. Technique, Management,
    Assainissement et Environnement, IBNET)

-   Effet attendu : restreint le set de KPI/indicateurs
    proposés/affichés.

**c) Filtre Indicateur**

-   Zone présente (libellé "Indicateur"), mais **le contrôle n'apparaît
    pas clairement** sur tes captures.

-   Logique probable : dropdown dépendant de **Famille d'indicateur**
    (cascading filter).

**d) Filtre Date**

-   Type : **sélecteur d'année** (pas mois/jour)

-   UX : sélection dans une grille par décennie (ex. 2020--2029), valeur
    affichée (ex. 2026)

**3) Zone "onglets" (workflow de gestion)**

Il y a 3 onglets qui correspondent à un **cycle de vie** de la donnée
KPI.

**Onglet 1 --- Attente de validation**

But : afficher les valeurs **soumises** mais **pas encore validées**.

-   Colonnes visibles :

    -   **N°**, **Opérateurs**, **kpi**, **Famille**, **Date**,
        **Donnée**, **Mes.**, **Progression**, **Cible**, **Status**,
        **Actions**

-   Point clé : présence de **"Actions"** ⇒ typiquement :

    -   *Valider / Rejeter* (admin), *Voir détail*, éventuellement
        *Éditer avant validation* selon rôle.

**Onglet 2 --- Données validées**

But : afficher l'historique **officiel** (valeurs approuvées).

-   Message métier : **"Les données ne sont modifiables qu'avant un
    délai de 3 mois (\*)"**

    -   ⇒ règle de verrouillage temporel (après 3 mois, modification
        impossible)

-   Toggle de filtrage : **Tous / Modifiable**

    -   *Modifiable* = ne montrer que les lignes encore dans la fenêtre
        des 3 mois.

-   Colonnes visibles :

    -   **N°**, **Opérateurs**, **kpi**, **kpiFamily**, **Date**,
        **Donnée**, **Mes.**, **Progression**, **Cible**, **Status**,
        **Créé le**, **Validé le**, **Nouvelle valeur**

-   Point clé : présence de **"Nouvelle valeur"** ⇒ permet probablement
    de **proposer une correction** (qui repart ensuite en "Attente de
    validation").

Note UI : ici la colonne s'appelle **kpiFamily** (anglais) alors que
l'onglet 1 affiche **Famille** (FR). À harmoniser.

**Onglet 3 --- Données à renseigner**

But : afficher les KPI **attendus** mais **non renseignés** (ou
incomplets) pour l'entreprise/année filtrées.

-   Colonnes visibles :

    -   **N°**, **Opérateurs**, **kpi**, **kpiFamily**, **Date**,
        **Donnée**, **Mes.**, **Progression**, **Cible**, **Status**,
        **Nouvelle valeur**

-   Point clé : **"Nouvelle valeur"** = champ de saisie pour
    **renseigner** une donnée manquante (ensuite statut → "Attente de
    validation", logiquement).

**4) Tableau de données (composant commun)**

-   Affichage "**Aucune donnée**" si vide.

-   Colonnes orientées KPI :

    -   **Donnée** (valeur), **Mes.** (unité), **Cible** (target),
        **Progression** (écart/avancement vs cible), **Status** (état du
        workflow)

-   La présence/absence de **Actions** dépend de l'onglet (workflow &
    permissions).

**5) Logique métier implicite (déduite de l'UI)**

**Cycle probable d'une valeur KPI**

1.  **À renseigner** → l'opérateur saisit **Nouvelle valeur**

2.  Soumission → passe en **Attente de validation**

3.  Admin **valide** → devient **Donnée validée**

4.  Correction (si dans 3 mois) → saisie **Nouvelle valeur** sur une
    donnée validée → retourne en **Attente de validation**

**Règles/contraintes implicites**

-   **Verrouillage après 3 mois** (modification limitée)

-   **Rôles** (probables) :

    -   Opérateur : renseigne / propose correction

    -   Admin : valide / rejette

**6) Points à clarifier (fonctionnels) que l'écran suggère**

-   Le filtre **Indicateur** : dropdown ? multi-select ? dépendance à
    Famille ?

-   Que contient exactement **Status** (valeurs possibles : *à
    renseigner, soumis, validé, rejeté, modifiable/non modifiable*,
    etc.) ?

-   **Nouvelle valeur** : saisie inline + bouton "Enregistrer" ? ou
    autosave ? ou modal ?

-   Dans **Attente de validation** : quelles actions exactes
    (valider/rejeter + commentaire ?) et traçabilité ?

[**Paramétrage \> Page accueil (**interface
d'administration**)**]{.mark}

**Sections**

-   **Liste des slides** (haut de page) + bouton **Ajouter une slide**

-   **Première Section** (bloc contenu) + bouton **Ajouter**

-   **Seconde Section** (bloc contenu) + bouton **Ajouter**

**Tableau 1 --- Liste des slides**

-   Colonnes :

    -   **Image**

    -   **Image en anglais**

    -   **Titre**

    -   **Titre en anglais**

    -   **Description**

    -   **Description en anglais**

    -   **Actions**

-   Actions :

    -   **Modifier** (crayon)

    -   **Supprimer** (corbeille) + confirmation

**Formulaire --- Slide (Ajouter / Modifier)**

-   Champs attendus (d'après le tableau) :

    -   Image (upload)

    -   Image EN (upload)

    -   Titre

    -   Titre en anglais

    -   Description

    -   Description en anglais

-   Validations recommandées :

    -   formats image (jpg/png/webp), taille max, dimension min

    -   titre requis

**Tableau 2 --- Première Section**

-   Colonnes :

    -   **Image**

    -   **Image en anglais**

    -   **Titre**

    -   **Titre en anglais**

    -   **Description**

    -   **Description en anglais**

    -   **Actions** (modifier / supprimer)

**Formulaire --- Élément "Première Section"**

-   Champs :

    -   Image FR, Image EN

    -   Titre FR, Titre EN

    -   **Description**

    -   **Description en anglais**

-   Validations :

    -   titres requis (FR/EN)

    -   images optionnelles ou requises (à trancher, mais être constant)

**Tableau 3 --- Seconde Section**

-   Colonnes :

    -   **Titre**

    -   **Titre anglais**

    -   **Description**

    -   **Description** en anglais

    -   **lien** (ex : lien embed YouTube)

    -   **Actions** (modifier / supprimer)

**Formulaire --- Élément "Seconde Section"**

-   Champs :

    -   Titre Francais

    -   Titre Anglais

    -   Description Français

    -   Description Anglais

    -   Lien (URL)

-   Validations :

    -   Lien obligatoire si l'élément est de type "vidéo"

    -   Contrôle URL (https) + option : n'accepter que
        youtube.com/embed/\... si vous standardisez

**Règles métier (Page accueil)**

-   Gestion de l'ordre d'affichage (recommandé) :

    -   Champ **position** / tri drag & drop

-   Suppression :

    -   Confirmation + impossibilité de supprimer si c'est le dernier
        élément requis (ex : minimum 1 slide), si vous imposez un
        minimum.

-   Multilingue :

    -   si FR/EN requis, forcer la complétude (pas de contenu "mixte"
        sur le site public).

**[Page "Paramétrage \> Formules" (Administration)]{.mark}**

**A. En-tête de page**

-   **Titre** : "Formules"

-   **Bloc** : "Liste des formules"

-   **CTA principal** : bouton **Ajouter une formule**

**B. Table "Liste des formules"**

Colonnes visibles :

1.  **Titre**

2.  **Titre en anglais**

3.  **Description en anglais**

4.  **Description**

5.  **Prix**

6.  **Visibilité** (toggle on/off)

7.  **Actions** (icônes)

Lignes existantes (exemple) :

-   FORMULE SILVER -- Prix 75 -- Visibilité activée

-   FORMULE GOLD -- Prix 100 -- Visibilité activée

-   FORMULE BRONZE -- Prix 50 -- Visibilité activée

Comportements attendus :

-   **Toggle Visibilité** : activation/désactivation d'une formule côté
    portail public (affichée/masquée).

-   **Actions** :

    -   **Éditer** (icône crayon)

    -   **Supprimer** (icône corbeille)

-   **Pagination** : navigation + "10 / page"

**C. Modale / panneau "Formule" (Ajout / édition)**

Quand on clique "Ajouter une formule", un panneau latéral évènementiel
s'ouvre avec :

Champs obligatoires (\*):

1.  **Titre**

2.  **Titre en anglais**

3.  **Prix** (input numérique avec stepper)

4.  **Description** (éditeur riche WYSIWYG : gras, italique, souligné,
    listes, etc.)

5.  **Description en anglais** (éditeur riche WYSIWYG : gras, italique,
    souligné, listes, etc.)

Boutons :

-   **Fermer** (annuler)

-   **Valider** (enregistrer)

**D. Validations attendues (logiques)**

-   Champs requis (titre français, titre anglais, prix, description,
    description anglais).

-   **Prix** :

    -   numérique, positif, éventuellement \>= 0

-   **Titres** :

    -   éviter doublons (au moins par langue), selon règle fonctionnelle

-   **Description WYSIWYG** :

    -   stockage HTML ⇒ prévoir **sanitization** (sécurité XSS)

-   **Suppression** :

    -   confirmation recommandée ("Êtes-vous sûr ?")

**[Page "Paramétrage \> Localisations"]{.mark}**

**A. En-tête**

-   Titre de module : **Localisations**

-   Sous-page affichée : **Continents**

-   Bouton : **Ajouter**

➡️ Ce module administre une **taxonomie géographique** (structure
hiérarchique).

**B. Tableau "Liste des continents"**

Colonnes :

-   **Titre**

-   **Description**

-   **Actions**

Spécificités :

-   Icône **"+"** à gauche de la ligne (ex : Afrique)\
    ➜ indique une **hiérarchie expandable** (ex : Continent → Pays →
    Ville / Région...).

-   Actions sur la ligne :

    -   **Éditer**

    -   **Statut actif** (badge "Activé" + toggle)

➡️ Il y a donc au minimum :

-   un champ **isActive / visible**

-   un système parent/enfant (tree).

**C. Modal "Continent"**

Champs requis visibles :

-   **Titre**

-   **Titre en anglais**

-   **Description** (éditeur riche)

-   **Description en anglais**

Boutons :

-   **Fermer**

-   **Valider**

✅ Ici le bilinguisme est complet (titre + description FR/EN).

[Paramétrages \> administrateurs (Definir MFA non obligatoire)]{.mark}

**1) Objectif du module**

Permettre au **Super Admin** de gérer les comptes administrateurs qui
pilotent la plateforme :

-   créer / inviter des administrateurs,

-   attribuer des **rôles** et des **périmètres d'accès** (scopes),

-   suivre la sécurité (MFA, connexions, verrouillages),

-   auditer toutes les actions sensibles (traçabilité).

**2) Structure de la page (sections UI)**

**A. En-tête + actions globales**

-   **Titre** : Administrateurs

-   Boutons :

    -   **Ajouter / Inviter un admin**

    -   **Gérer rôles & permissions**

    -   **Journal d'audit**

    -   **Exporter** (CSV/XLSX) / **Importer** (optionnel)

    -   **Paramètres sécurité** (MFA obligatoire, politique mot de
        passe, etc.)

**B. Barre de recherche & filtres (indispensable)**

Filtres recommandés :

-   Recherche : *nom / email / username*

-   **Rôle**

-   **Statut** : Actif / Suspendu / Invité / Verrouillé

-   **MFA** : Activé / Non activé

-   **Dernière connexion** : (jamais, \<7j, \<30j...)

-   **Périmètre** : Pays / Opérateur / Module (si votre modèle le
    prévoit)

✅ Bonus UX : "chips" de filtres + bouton **Réinitialiser**.

**C. Tableau liste des administrateurs (vue principale)**

Colonnes proposées (optimisées) :

-   Admin (Nom + Prénom)

-   Email

-   Rôle(s)

-   Périmètre (ex. "Tous opérateurs" / "SONES, ONEP")

-   Statut

-   MFA

-   Dernière connexion

-   Créé le / Créé par

-   Actions

**Actions ligne** (icônes + menu "⋯") :

-   Voir profil

-   Modifier

-   Suspendre / Réactiver

-   Réinitialiser mot de passe / Renvoyer invitation

-   Forcer déconnexion (kill sessions)

-   Verrouiller / Déverrouiller

-   Supprimer (selon politique)

Suggestion : garder **2 actions visibles** (Voir / Modifier), le reste
dans "⋯" pour éviter l'encombrement.

**D. Panneau "Détails" (drawer ou page dédiée)**

Quand on clique sur un admin :

-   Identité + contact

-   Rôles & permissions

-   Périmètres

-   Sécurité (MFA, dernières connexions, appareils)

-   Historique actions (audit ciblé sur cet admin)

**3) Workflow recommandé (très important)**

**Option 1 --- Invitation (recommandé en production)**

1.  Super Admin "Invite" (email)

2.  L'admin reçoit un lien unique (TTL 24--72h)

3.  Définition du mot de passe + configuration MFA

4.  Compte activé automatiquement (ou après validation)

✅ Avantages : pas de mot de passe manipulé côté admin.

**Option 2 --- Création directe (utile en environnement interne)**

-   Création + mot de passe temporaire

-   Obligation de changement à la première connexion

**4) Formulaire "Ajouter / Modifier un administrateur" (sections)**

**A. Identité (obligatoire)**

-   Nom\*

-   Prénom\*

-   Email\* (unique, validé)

-   Téléphone (optionnel)

-   Username (auto-généré + modifiable avec contrainte d'unicité)

**B. Accès (RBAC)**

-   Rôle(s)\* (un ou plusieurs)

-   Permissions fines (optionnel si vous faites RBAC strict)

-   Périmètres / scopes (si applicable) :

    -   opérateurs autorisés

    -   pays/régions autorisés

    -   modules accessibles (ex. "Données", "Paramétrage",
        "Utilisateurs"...)

**C. Sécurité**

-   MFA requis : Oui/Non (souvent "Oui" par défaut)

-   Statut : Actif / Suspendu

-   (Si invitation) : bouton **Renvoyer invitation**

**D. Notifications (optionnel mais utile)**

-   Recevoir alertes sécurité (connexion suspecte, échecs répétés)

-   Recevoir alertes "données en attente de validation" (si rôle
    validateur)

**5) Rôles et permissions (modèle recommandé)**

**Rôles "standards" (pratiques)**

  -----------------------------------------------------------------------
  **Rôle**       **Ce qu'il peut faire**
  -------------- --------------------------------------------------------
  Super Admin    Tout, y compris rôles, sécurité, suppression, audit

  Admin          Gestion globale hors rôles/sécurité critique
  Plateforme     

  Admin Données  Gestion indicateurs + données + imports, pas de
                 paramétrage sensible

  Validateur     Valider/rejeter données, commenter, historiser

  Support        Réinitialiser comptes, aider, voir logs limités

  Lecture seule  Accès consultation, export (optionnel)
  -----------------------------------------------------------------------

✅ Derrière, vous mappez des permissions par module :\
users.read, users.write, kpi.manage, data.validate, settings.manage,
audit.read, etc.

**6) Règles métier & validations (anti-bugs)**

-   Email obligatoire + unique

-   Username unique

-   Un admin ne peut pas **se retirer** son dernier droit "Super Admin"

-   Suppression : préférer **désactivation** (soft delete) +
    historisation

-   Si MFA requis : empêcher accès tant que MFA non configuré

-   Verrouillage automatique après X tentatives (ex. 5) + déverrouillage
    manuel

-   Expiration des invitations + possibilité de renvoi

-   "Forcer déconnexion" invalide toutes les sessions actives

**7) Sécurité & audit (à ne pas négliger)**

-   Mots de passe hashés (argon2/bcrypt)

-   MFA TOTP (Google Authenticator / Authy) + codes de secours

-   Journalisation complète :

    -   création / modification admin

    -   changement rôle / périmètre

    -   suspension / réactivation

    -   export de données sensibles

    -   connexions + IP + user-agent (selon conformité)

-   Rate limiting + protection bruteforce

-   Logs consultables par Super Admin uniquement

**8) Objets BD (Prisma) à prévoir (liste concise)**

-   AdminUser (profil, statut, lastLoginAt...)

-   Role, Permission, RolePermission, UserRole

-   Scope (selon votre logique) : UserOperatorScope, UserCountryScope,
    UserModuleScope

-   InvitationToken (hash, expireAt, usedAt)

-   PasswordResetToken

-   MfaSecret / MfaRecoveryCode

-   Session (si vous gérez sessions côté DB)

-   AuditLog (actorId, action, entity, before/after, createdAt)

**9) Bonus UX "premium" (fort impact)**

-   Badges clairs : **Actif / Suspendu / Invité / MFA**

-   Indicateur "Dernière connexion : jamais" (repérer comptes
    inutilisés)

-   Bouton "Copier email"

-   Actions dangereuses avec double confirmation + motif (ex.
    suspension)

-   Vue "Activité récente" en bas de page (mini-log)

[\
]{.mark}

[DESCRIPTION DES BESOINS FONCTIONNELS]{.mark}

+----------------+-----------------------------------------------------+
| **Espace       | -   Portail accessible à tout visiteur depuis site  |
| Public**       |     web de l'AAE                                    |
|                |                                                     |
|                | -   Charte graphique homogène avec les couleurs     |
|                |     charte AfWASA / AAEA                            |
|                |                                                     |
|                | -   Affiche un aperçu des données libres (teaser)   |
|                |                                                     |
|                | -   Propose des données à la vente et l'abonnement  |
|                |     à la plateforme                                 |
+================+=====================================================+
| **Espace       | -   Portail réservé aux utilisateurs ayant souscrit |
| Abonné**       |     à l'abonnement                                  |
|                |                                                     |
|                | -   Accessible après authentification (nom          |
|                |     d'utilisateur et mot de passe)                  |
|                |                                                     |
|                | -   Permet la consultation et l'extraction des      |
|                |     données disponibles sur la plateforme           |
|                |                                                     |
|                | -   Facturation périodique et blocage en cas        |
|                |     d'impayé                                        |
+----------------+-----------------------------------------------------+
| **Espace       | -   Portail réservé aux membres contributeurs       |
| Opérateurs     |     (fournisseurs de données)                       |
| (membres)**    |                                                     |
|                | -   Accessible après authentification (nom          |
|                |     d'utilisateur et mot de passe)                  |
|                |                                                     |
|                | -   Permet le chargement de données sur les         |
|                |     indicateurs par les membres                     |
|                |                                                     |
|                | -   Permet également la consultation et             |
|                |     l'extraction des données disponibles sur la     |
|                |     plateforme                                      |
+----------------+-----------------------------------------------------+
| **Ad           | -   Module réservé aux administrateurs de la        |
| ministration** |     plateforme au niveau de l'AAEA                  |
|                |                                                     |
|                | -   Intègre le module gestion des KPI (définition   |
|                |     des indicateurs, seuils, etc.)                  |
|                |                                                     |
|                | -   Permet la configuration des données             |
|                |     référentiels (liste de membres, etc.)           |
|                |                                                     |
|                | -   Permet l'administration des opérateurs          |
|                |     (membres) et des abonnés (création, suspension  |
|                |     de comptes, etc.)                               |
|                |                                                     |
|                | -   Permet le monitoring et le reporting            |
+----------------+-----------------------------------------------------+

[Fonctionnalités détaillées]{.mark}

[Espace public (Frontend)]{.mark}

Structure header : (Logo et Menu (Liens et boutons)

MENU

-   Accueil (<https://benchmarking.afwasa.org>)

-   Catalogue des indicateurs (<https://benchmarking.afwasa.org/kpis>)

-   Opérateurs (<https://benchmarking.afwasa.org/operators>)

-   Benchmark (<https://benchmarking.afwasa.org/benchmark>)

-   Bouton "Se connecter"

-   Bouton "S'inscrire" (sous-menu déroulant : Abonné ou Opérateur)

-   Bouton de changement de langue (Français et Anglais)

+-------------+-------------------------+-----------------------------+
| Fon         | Description             | Cas d'utilisation           |
| ctionnalité |                         |                             |
+=============+=========================+=============================+
| **Accueil** | *Accès à la page        | 1.  *Consulter la page      |
|             | d'accueil du portail de |     d'accueil*              |
|             | visualisation des KPI*  |                             |
+-------------+-------------------------+-----------------------------+
| **C         | *Consultation des       | 1.  *Consulter le catalogue |
| onsultation | données libres d'accès  |     d'indicateurs           |
| de données  | (mode teaser)*          |     disponibles en mode     |
| libres      |                         |     gratuit (teaser)*       |
| (teaser)**  |                         |                             |
|             |                         | 2.  *Consulter le détail    |
|             |                         |     d'un indicateur*        |
|             |                         |                             |
|             |                         | 3.  *Faire des analyses     |
|             |                         |     comparatives*           |
|             |                         |                             |
|             |                         | 4.  *Faire des analyses     |
|             |                         |     rétrospectives*         |
|             |                         |                             |
|             |                         | 5.  *Exporter les données   |
|             |                         |     relatives à             |
|             |                         |     l'indicateur*           |
+-------------+-------------------------+-----------------------------+
| **          | *Inscription à la       | 1.  *S'inscrire (créer un   |
| Inscription | plateforme (création de |     compte) en tant         |
| et/ou       | compte) et/ou           |     qu'abonné ou membre*    |
| A           | abonnement (paiement    |                             |
| bonnement** | droit d'abonnement)*    | 2.  *S'acquitter des droits |
|             |                         |     d'abonnement (paiement) |
|             |                         |     le cas échéant*         |
+-------------+-------------------------+-----------------------------+

[Espace abonné]{.mark}

+-------------+----------------------+--------------------------------+
| Fon         | Description          | Cas d'utilisation              |
| ctionnalité |                      |                                |
+=============+======================+================================+
| **Connexion | *Connexion à         | 1.  *Se connecter en tant      |
| abonné**    | l'espace abonné*     |     qu'abonné*                 |
|             |                      |                                |
|             |                      | 2.  *Réinitialiser son mot de  |
|             |                      |     passe oublié*              |
|             |                      |                                |
|             |                      | 3.  *Se déconnecter (après     |
|             |                      |     connexion)*                |
+-------------+----------------------+--------------------------------+
| **C         | *Consultation de     | 1.  *Accéder au catalogue de   |
| onsultation | l'exhaustivité des   |     tous les indicateurs*      |
| de          | données en tant      |                                |
| données**   | qu'abonné, analyses  | 2.  *Consulter le détail d'un  |
|             | et extractions*      |     indicateur*                |
|             |                      |                                |
|             |                      | 3.  *Faire des analyses        |
|             |                      |     comparatives*              |
|             |                      |                                |
|             |                      | 4.  *Faire des analyses        |
|             |                      |     rétrospectives*            |
|             |                      |                                |
|             |                      | 5.  *Exporter les données      |
|             |                      |     relatives à l'indicateur*  |
+-------------+----------------------+--------------------------------+
| **Gestion   | *Consultation des    | 1.  *Consulter le détail de    |
| a           | informations         |     son abonnement (début,     |
| bonnement** | relatives à          |     échéance, etc.)*           |
|             | l'abonnement et mis  |                                |
|             | à jour de            | ```{=html}                     |
|             | l'abonnement*        | <!-- -->                       |
|             |                      | ```                            |
|             |                      | 6.  *Consulter l'historique    |
|             |                      |     des paiements réalisés*    |
|             |                      |                                |
|             |                      | 7.  *Renouveler son            |
|             |                      |     abonnement*                |
|             |                      |                                |
|             |                      | 8.  *Résilier son abonnement*  |
+-------------+----------------------+--------------------------------+
| **Profil**  | *Consultation des    | 1.  *Consulter le détail de    |
|             | informations de      |     son profil*                |
|             | profil*              |                                |
|             |                      | ```{=html}                     |
|             |                      | <!-- -->                       |
|             |                      | ```                            |
|             |                      | 9.  *Modifier ses informations |
|             |                      |     de profil (nom, contacts,  |
|             |                      |     mot de passe, etc.)*       |
+-------------+----------------------+--------------------------------+

[Espace membre]{.mark}

+-------------+----------------------+---+--------------------------------+---+
| Fon         | Description          | C |                                |   |
| ctionnalité |                      | a |                                |   |
|             |                      | s |                                |   |
|             |                      | d |                                |   |
|             |                      | ' |                                |   |
|             |                      | u |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | l |                                |   |
|             |                      | i |                                |   |
|             |                      | s |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
+=============+======================+===+================================+===+
| **Connexion | *Connexion à         | 1 |                                |   |
| membre**    | l'espace membre*     | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | S |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | c |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | n |                                |   |
|             |                      | e |                                |   |
|             |                      | c |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | e |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | t |                                |   |
|             |                      | a |                                |   |
|             |                      | n |                                |   |
|             |                      | t |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | q |                                |   |
|             |                      | u |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | m |                                |   |
|             |                      | e |                                |   |
|             |                      | m |                                |   |
|             |                      | b |                                |   |
|             |                      | r |                                |   |
|             |                      | e |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 2 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | R |                                |   |
|             |                      | é |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | i |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | i |                                |   |
|             |                      | s |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | s |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | m |                                |   |
|             |                      | o |                                |   |
|             |                      | t |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | p |                                |   |
|             |                      | a |                                |   |
|             |                      | s |                                |   |
|             |                      | s |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | o |                                |   |
|             |                      | u |                                |   |
|             |                      | b |                                |   |
|             |                      | l |                                |   |
|             |                      | i |                                |   |
|             |                      | é |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 3 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | S |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | é |                                |   |
|             |                      | c |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | n |                                |   |
|             |                      | e |                                |   |
|             |                      | c |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | ( |                                |   |
|             |                      | a |                                |   |
|             |                      | p |                                |   |
|             |                      | r |                                |   |
|             |                      | è |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | c |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | n |                                |   |
|             |                      | e |                                |   |
|             |                      | x |                                |   |
|             |                      | i |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | ) |                                |   |
|             |                      | * |                                |   |
+-------------+----------------------+---+--------------------------------+---+
| **          | *Publication de      | 1 |                                |   |
| Publication | données en tant que  | . |                                |   |
| de          | membre contributeur* |   |                                |   |
| données**   |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | C |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | s |                                |   |
|             |                      | u |                                |   |
|             |                      | l |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | a |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | i |                                |   |
|             |                      | s |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | s |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | s |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 2 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | C |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | s |                                |   |
|             |                      | u |                                |   |
|             |                      | l |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | é |                                |   |
|             |                      | t |                                |   |
|             |                      | a |                                |   |
|             |                      | i |                                |   |
|             |                      | l |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | ' |                                |   |
|             |                      | u |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 3 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | C |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | s |                                |   |
|             |                      | u |                                |   |
|             |                      | l |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | ' |                                |   |
|             |                      | h |                                |   |
|             |                      | i |                                |   |
|             |                      | s |                                |   |
|             |                      | t |                                |   |
|             |                      | o |                                |   |
|             |                      | r |                                |   |
|             |                      | i |                                |   |
|             |                      | q |                                |   |
|             |                      | u |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | v |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | p |                                |   |
|             |                      | u |                                |   |
|             |                      | b |                                |   |
|             |                      | l |                                |   |
|             |                      | i |                                |   |
|             |                      | é |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 4 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | D |                                |   |
|             |                      | é |                                |   |
|             |                      | c |                                |   |
|             |                      | l |                                |   |
|             |                      | a |                                |   |
|             |                      | r |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | u |                                |   |
|             |                      | n |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | n |                                |   |
|             |                      | o |                                |   |
|             |                      | u |                                |   |
|             |                      | v |                                |   |
|             |                      | e |                                |   |
|             |                      | l |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | v |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | p |                                |   |
|             |                      | o |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | u |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | e |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | p |                                |   |
|             |                      | a |                                |   |
|             |                      | r |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | u |                                |   |
|             |                      | l |                                |   |
|             |                      | i |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | e |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | m |                                |   |
|             |                      | o |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | s |                                |   |
|             |                      | a |                                |   |
|             |                      | i |                                |   |
|             |                      | s |                                |   |
|             |                      | i |                                |   |
|             |                      | e |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 5 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | D |                                |   |
|             |                      | é |                                |   |
|             |                      | c |                                |   |
|             |                      | l |                                |   |
|             |                      | a |                                |   |
|             |                      | r |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | n |                                |   |
|             |                      | o |                                |   |
|             |                      | u |                                |   |
|             |                      | v |                                |   |
|             |                      | e |                                |   |
|             |                      | l |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | v |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | t |                                |   |
|             |                      | o |                                |   |
|             |                      | u |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | s |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | p |                                |   |
|             |                      | a |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | m |                                |   |
|             |                      | p |                                |   |
|             |                      | o |                                |   |
|             |                      | r |                                |   |
|             |                      | t |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | f |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | h |                                |   |
|             |                      | i |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      | * |                                |   |
+-------------+----------------------+---+--------------------------------+---+
| **C         | *Consultation de     | 1 |                                |   |
| onsultation | l'exhaustivité des   | . |                                |   |
| de          | données en tant que  |   |                                |   |
| données**   | membre, analyses et  |   |                                |   |
|             | extractions*         | * |                                |   |
|             |                      | A |                                |   |
|             |                      | c |                                |   |
|             |                      | c |                                |   |
|             |                      | é |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | a |                                |   |
|             |                      | u |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | o |                                |   |
|             |                      | g |                                |   |
|             |                      | u |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | t |                                |   |
|             |                      | o |                                |   |
|             |                      | u |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | s |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 2 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | C |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | s |                                |   |
|             |                      | u |                                |   |
|             |                      | l |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | é |                                |   |
|             |                      | t |                                |   |
|             |                      | a |                                |   |
|             |                      | i |                                |   |
|             |                      | l |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | ' |                                |   |
|             |                      | u |                                |   |
|             |                      | n |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 3 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | F |                                |   |
|             |                      | a |                                |   |
|             |                      | i |                                |   |
|             |                      | r |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | a |                                |   |
|             |                      | n |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | y |                                |   |
|             |                      | s |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | c |                                |   |
|             |                      | o |                                |   |
|             |                      | m |                                |   |
|             |                      | p |                                |   |
|             |                      | a |                                |   |
|             |                      | r |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | v |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 4 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | F |                                |   |
|             |                      | a |                                |   |
|             |                      | i |                                |   |
|             |                      | r |                                |   |
|             |                      | e |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | a |                                |   |
|             |                      | n |                                |   |
|             |                      | a |                                |   |
|             |                      | l |                                |   |
|             |                      | y |                                |   |
|             |                      | s |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | r |                                |   |
|             |                      | é |                                |   |
|             |                      | t |                                |   |
|             |                      | r |                                |   |
|             |                      | o |                                |   |
|             |                      | s |                                |   |
|             |                      | p |                                |   |
|             |                      | e |                                |   |
|             |                      | c |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | v |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      | * |                                |   |
|             |                      |   |                                |   |
|             |                      | 5 |                                |   |
|             |                      | . |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | * |                                |   |
|             |                      | E |                                |   |
|             |                      | x |                                |   |
|             |                      | p |                                |   |
|             |                      | o |                                |   |
|             |                      | r |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | r |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | d |                                |   |
|             |                      | o |                                |   |
|             |                      | n |                                |   |
|             |                      | n |                                |   |
|             |                      | é |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | r |                                |   |
|             |                      | e |                                |   |
|             |                      | l |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | i |                                |   |
|             |                      | v |                                |   |
|             |                      | e |                                |   |
|             |                      | s |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | à |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      |   |                                |   |
|             |                      | l |                                |   |
|             |                      | ' |                                |   |
|             |                      | i |                                |   |
|             |                      | n |                                |   |
|             |                      | d |                                |   |
|             |                      | i |                                |   |
|             |                      | c |                                |   |
|             |                      | a |                                |   |
|             |                      | t |                                |   |
|             |                      | e |                                |   |
|             |                      | u |                                |   |
|             |                      | r |                                |   |
|             |                      | * |                                |   |
+-------------+----------------------+---+--------------------------------+---+
| **Profil**  | *Consultation des    |   | 1.  *Consulter le détail de    |   |
|             | informations de      |   |     son profil*                |   |
|             | profil*              |   |                                |   |
|             |                      |   | 2.  *Modifier ses informations |   |
|             |                      |   |     de profil (nom, contacts,  |   |
|             |                      |   |     mot de passe, etc.)*       |   |
+-------------+----------------------+---+--------------------------------+---+

[Indicateurs de performances à prendre en charge]{.mark}

-   Famille indicateur (Ex : Management, Technique, Assainissement et
    environnement, etc )

-   Nom Indicateur

-   Format inputs (mode valeur direct ou valeurs des 2 parametres pour
    auto calcul par l'application

-   Périodicité (Mensuelle, trimestre, semestre , Annuelle)

-   Descriptions de l'indicateur (Axes Analyses)

-   Format Visualisations de l'indicateur (choix de la visualisation :
    Jauge, Barre de progression, Courbe de tendance, histogramme etc)

[Profil des utilisateurs]{.mark}

**Grand public**

Utilisateur non connecté (non opérateur (membre) / non abonné) : accès
aux contenus publics et indicateurs "teaser" : Tout visiteur de la
plateforme

**Abonné**

Utilisateur connecté avec abonnement actif : accès aux données payantes
(module abonné) selon le plan souscrit.

**Opérateurs (membres)**

Opérateur d'eau et/ou d'assainissement (Membre contributeur de données)
: accès à la publication/mise à jour des KPI autorisés + consultation
selon droits.

**Administrateur**

Gestion opérationnelle de la plateforme : utilisateurs, indicateurs,
abonnements, monitoring, paramétrages courants. (Rôles à définir
dynamiquement selon les rôles définis)

**Super Administrateur**

Accès complet : tous privilèges, paramétrages sensibles (tarifs,
référentiels maîtres), audit et sécurité.

**[SCHEMA PRISMA]{.mark}**

// This is your Prisma schema file,

// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {

provider = \"prisma-client-js\"

}

datasource db {

provider = \"sqlite\"

url = env(\"DATABASE_URL\")

}

// ============================================

// USER MANAGEMENT

// ============================================

enum UserType {

ADMIN

SUPER_ADMIN

SUBSCRIBER

OPERATOR

}

enum UserStatus {

ACTIVE

SUSPENDED

DELETED

}

model User {

id String \@id \@default(cuid())

email String \@unique

password String

name String?

userType UserType \@default(ADMIN)

status UserStatus \@default(ACTIVE)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

// Relations

subscriberProfile SubscriberProfile?

operatorProfile OperatorProfile?

auditLogs AuditLog\[\]

kpiValues KpiValue\[\]

@@index(\[email\])

@@index(\[userType\])

}

model SubscriberProfile {

id String \@id \@default(cuid())

userId String \@unique

organizationName String?

position String?

phone String?

address String?

country String?

subscriptionPlanId String?

subscriptionStatus String \@default(\"inactive\") // active, inactive,
expired

subscriptionStart DateTime?

subscriptionEnd DateTime?

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

user User \@relation(fields: \[userId\], references: \[id\], onDelete:
Cascade)

plan SubscriptionPlan? \@relation(fields: \[subscriptionPlanId\],
references: \[id\])

@@index(\[userId\])

}

model OperatorProfile {

id String \@id \@default(cuid())

userId String \@unique

name String

code String \@unique

country String

region String?

address String?

phone String?

email String?

website String?

validationStatus String \@default(\"pending\") // pending, validated,
rejected

logo String?

description String?

yearFounded Int?

populationServed Int?

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

user User \@relation(fields: \[userId\], references: \[id\], onDelete:
Cascade)

kpiValues KpiValue\[\]

@@index(\[userId\])

@@index(\[code\])

@@index(\[country\])

}

// ============================================

// SUBSCRIPTION PLANS

// ============================================

enum Periodicity {

MONTHLY

QUARTERLY

ANNUAL

}

model SubscriptionPlan {

id String \@id \@default(cuid())

name String \@unique

nameFr String?

description String?

descriptionFr String?

price Float

currency String \@default(\"EUR\")

periodicity Periodicity \@default(ANNUAL)

features String? // JSON array of features

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

subscribers SubscriberProfile\[\]

@@index(\[isActive\])

}

// ============================================

// KPI SYSTEM

// ============================================

enum KpiPeriod {

Q1

Q2

Q3

Q4

ANNUAL

}

enum KpiValueType {

CALCULATED // Value calculated from parameters

DIRECT // Value entered directly

}

enum KpiValueStatus {

DRAFT

SUBMITTED

VALIDATED

REJECTED

}

model KpiFamily {

id String \@id \@default(cuid())

name String \@unique

nameFr String?

description String?

descriptionFr String?

code String \@unique

icon String?

color String?

order Int \@default(0)

isTeaser Boolean \@default(false) // Show on homepage teaser

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

kpis Kpi\[\]

@@index(\[code\])

@@index(\[order\])

}

model Kpi {

id String \@id \@default(cuid())

code String \@unique

name String

nameFr String?

description String?

descriptionFr String?

definition String?

definitionFr String?

unit String?

kpiFamilyId String

periodicity KpiPeriod \@default(ANNUAL)

formula String? // Formula expression for calculation

formulaFr String?

param1Label String? // Label for parameter 1 (numerator)

param1LabelFr String?

param2Label String? // Label for parameter 2 (denominator)

param2LabelFr String?

supportsCalculated Boolean \@default(true) // Can be calculated from
parameters

supportsDirect Boolean \@default(true) // Can be entered directly

visualizationTypes String? // JSON array: \[\"bar\", \"line\",
\"table\", etc.\]

isTeaser Boolean \@default(false) // Show on homepage

isMemberOnly Boolean \@default(false) // Only for subscribed members

order Int \@default(0)

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

family KpiFamily \@relation(fields: \[kpiFamilyId\], references: \[id\],
onDelete: Cascade)

values KpiValue\[\]

@@index(\[code\])

@@index(\[kpiFamilyId\])

@@index(\[isActive\])

@@index(\[order\])

}

model KpiValue {

id String \@id \@default(cuid())

kpiId String

operatorId String? // If null, it\'s a benchmark value

userId String? // User who entered the value

year Int

period KpiPeriod \@default(ANNUAL)

valueType KpiValueType \@default(DIRECT)

// For DIRECT entry

value Float?

// For CALCULATED entry

param1 Float? // Parameter 1 (e.g., numerator)

param2 Float? // Parameter 2 (e.g., denominator)

calculatedValue Float? // Auto-calculated result

status KpiValueStatus \@default(DRAFT)

comments String?

source String? // Source document name

validationDate DateTime?

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

kpi Kpi \@relation(fields: \[kpiId\], references: \[id\], onDelete:
Cascade)

operator OperatorProfile? \@relation(fields: \[operatorId\], references:
\[id\], onDelete: Cascade)

user User? \@relation(fields: \[userId\], references: \[id\])

@@unique(\[kpiId, operatorId, year, period\])

@@index(\[kpiId\])

@@index(\[operatorId\])

@@index(\[year\])

@@index(\[status\])

}

// ============================================

// HOMEPAGE CONTENT

// ============================================

model HeroSlider {

id String \@id \@default(cuid())

title String

titleFr String?

subtitle String?

subtitleFr String?

description String?

descriptionFr String?

imageUrl String

linkUrl String?

linkText String?

linkTextFr String?

order Int \@default(0)

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[isActive\])

@@index(\[order\])

}

model HomeFeatureBlock {

id String \@id \@default(cuid())

title String

titleFr String?

description String?

descriptionFr String?

icon String?

linkUrl String?

linkText String?

linkTextFr String?

order Int \@default(0)

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[isActive\])

@@index(\[order\])

}

model HomeVideoSection {

id String \@id \@default(cuid())

title String

titleFr String?

description String?

descriptionFr String?

videoUrl String? // YouTube/Vimeo embed URL

thumbnailUrl String?

order Int \@default(0)

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[isActive\])

@@index(\[order\])

}

model HomeKpiTeaser {

id String \@id \@default(cuid())

title String

titleFr String?

description String?

descriptionFr String?

kpiFamilyId String

linkUrl String?

order Int \@default(0)

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[isActive\])

@@index(\[order\])

}

model HomePricingSection {

id String \@id \@default(cuid())

title String

titleFr String?

description String?

descriptionFr String?

plans String? // JSON array of plan info

order Int \@default(0)

isActive Boolean \@default(true)

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[isActive\])

@@index(\[order\])

}

// ============================================

// REFERENCE DATA

// ============================================

model Region {

id String \@id \@default(cuid())

name String \@unique

nameFr String?

code String \@unique

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[code\])

}

model Country {

id String \@id \@default(cuid())

name String

nameFr String?

code String \@unique

regionId String?

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[code\])

@@index(\[regionId\])

}

model Currency {

id String \@id \@default(cuid())

code String \@unique

name String

nameFr String?

symbol String?

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[code\])

}

// ============================================

// AUDIT LOGS

// ============================================

enum AuditAction {

CREATE

UPDATE

DELETE

VALIDATE

REJECT

LOGIN

LOGOUT

EXPORT

}

model AuditLog {

id String \@id \@default(cuid())

userId String?

action AuditAction

entity String // e.g., \"KpiValue\", \"OperatorProfile\"

entityId String?

oldValue String? // JSON string

newValue String? // JSON string

ipAddress String?

userAgent String?

description String?

createdAt DateTime \@default(now())

user User? \@relation(fields: \[userId\], references: \[id\], onDelete:
SetNull)

@@index(\[userId\])

@@index(\[entity\])

@@index(\[createdAt\])

}

// ============================================

// SETTINGS

// ============================================

model Setting {

id String \@id \@default(cuid())

key String \@unique

value String

valueFr String?

type String \@default(\"string\") // string, number, boolean, json

category String? // e.g., \"general\", \"kpi\", \"home\"

description String?

createdAt DateTime \@default(now())

updatedAt DateTime \@updatedAt

@@index(\[key\])

@@index(\[category\])

}
