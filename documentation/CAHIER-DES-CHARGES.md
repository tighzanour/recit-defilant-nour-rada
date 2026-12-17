# Cahier des charges — De l’autre côté

**Équipe** : Nour Tighza, Rada Ben Maiz

**Thème** : Fiction

**Brainstorm FigJam** : [brainstorm](https://www.figma.com/board/nTFqfUiqsIPuZoVTESW0tV/brainstorming)

**Storyboard Figma** : [storyboard](https://www.figma.com/design/4ZoK9RsyJBkwHoGmFtEzKt/tighza_ben-maiz_storyboard?node-id=0-1)

## 1. Le concept

Notre récit parle de la guerre, précisément des différences chez deux camps qui sont en conflit. Le visiteur est amené à retenir qu'il n'y a pas vraiment de gentil ou de méchant dans une guerre, mais que c'est plus complexe que ça. La majorité des personnes impliquées dans une guerre cherchent surtout à survivre. L'idée s'adresse à toute personne qui ne connait pas la philosophie des conflits humains.

**En une phrase** : Deux camps sont en guerre et se battent pour défendre ce qui leur est cher tandis que des silhouettes mauves observent les affrontements depuis une crête.

## 2. Le storyboard

- [Storyboard final (PDF)](storyboard.pdf)
- [Storyboard sur Figma](https://www.figma.com/design/4ZoK9RsyJBkwHoGmFtEzKt/tighza_ben-maiz_storyboard?node-id=0-1)

Le récit commence du point de vue du camp bleu, puis se poursuit du côté rouge. Le duel dans la grotte rapproche les deux points de vue. Depuis la crête, les silhouettes mauves observent la bataille dans la vallée.

## 3. Les chapitres

| #   | Titre                | Contenu                                                                                                                               | Animation signature                                                                       | Technique            | Médias principaux                           | Responsable |
| --- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------- | ----------- |
| 1   | Un moment de paix    | Un père garde une pomme pour son fils dans le village bleu enneigé. La famille se retrouve autour de la table.                        | Le zoom rapproche le lecteur du village enneigé.                                          | GSAP + ScrollTrigger | Village, neige et famille                   | Nour        |
| 2   | L’ennemi approche    | Un soldat rouge menace un elfe bleu. Les villageois se rassemblent autour du soldat.                                                  | Deux calques glissent en sens opposés pendant la confrontation.                           | GSAP + ScrollTrigger | Villageois, soldats et décor du duel        | Nour        |
| 3   | Le héros             | Un elfe bleu libère des prisonniers. Les Bleus incendient le village rouge et célèbrent leur victoire.                                | Le plan s’élargit sur le village en flammes après l’apparition de la lune et de la foule. | GSAP + ScrollTrigger | Prisonniers, ruines, lune, flammes et foule | Nour        |
| 4   | De l’autre côté      | Le récit suit les familles rouges après l’incendie. Une mère retrouve son fils, puis découvre une lettre de l’armée après son départ. | La lettre de l’armée monte à l’écran.                                                     | CSS au défilement    | Village rouge, mère, fils et lettre         | Rada        |
| 5   | Le prix de la guerre | Les deux combattants se retrouvent dans la grotte. Le soldat rouge est blessé et l’elfe bleu repart seul.                             | Le plan s’élargit autour du guerrier blessé dans la grotte.                               | CSS au défilement    | Grotte, guerriers, épée et plancher         | Rada        |
| 6   | Le troisième regard  | La bataille se poursuit dans la vallée pendant que des silhouettes mauves l’observent depuis la crête.                                | Le zoom rapproche le regard des silhouettes mauves.                                       | CSS au défilement    | Bataille, forêt et silhouettes mauves       | Rada        |

## 4. La matrice de responsabilités

| Élément                                          | Responsable                                       | Réalisation                                                                                                     |
| ------------------------------------------------ | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Chapitres 1 à 3                                  | Nour                                              | Contenu, médias et animations du camp bleu                                                                      |
| Chapitres 4 à 6                                  | Rada                                              | Contenu, médias et animations du camp rouge et de la conclusion                                                 |
| Média animable du camp bleu                      | Nour                                              | à voir                                                                                                          |
| Média animable du camp rouge ou de la conclusion | Rada                                              | à voir                                                                                                          |
| Barre de progression Vue                         | Nour                                              | [progression.js](../js/progression.js)                                                                          |
| Navigateur de chapitres Vue                      | Rada                                              | [navigation.js](../js/navigation.js)                                                                            |
| Dataviz et API externe                           | Nour pour l’intégration de l’API et des compteurs | [ch-06.js](../js/chapitres/ch-06.js), commit d0675d0. La contribution de conception reste à préciser en équipe. |
| Extension GSAP SplitText                         | Nour pour l’exemple présenté au chapitre 1        | Texte de la scène A1 séparé et animé mot par mot dans [ch-01.js](../js/chapitres/ch-01.js)                      |
| Chargement des chapitres depuis JSON             | Nour et Rada                                      | Nour pour les chapitres 1 à 3, Rada pour les chapitres 4 à 6                                                    |
| Structure commune et intégration finale          | Nour et Rada                                      | HTML principal, styles communs et mise en commun des chapitres                                                  |

## 5. Le modèle de données

Le fichier [data.json](../data/data.json) contient les 6 chapitres. Chaque chapitre porte un identifiant comme `chapitre-1`, un numéro, un titre, un responsable, un tableau `texte` et un objet `contenu`.

## 6. La dataviz

- **Emplacement** : À la toute fin de la page.
- **Données** : Nombre de réfugiés en 2025 (en millions) par pays (Afghanistan, Myanmar, Soudan et Ukraine).
- **Source** : [Banque mondiale](https://data.worldbank.org/indicator/SM.POP.RHCR.EO).
- **Interaction** : La page charge les données à l’approche de la section. Les quatre nombres montent jusqu’aux valeurs finales.
- **Lien avec le récit** : Les familles qui fuient l’incendie dans la fiction introduisent la question du départ forcé. Les chiffres donnent un repère sur des situations réelles.

## 7. L’inventaire des médias

Les décors, les personnages et les calques devraient être en WebP.

| Responsable | Média proposé pour la présentation            | Fichiers et animation                                                                                                                                                             |
| ----------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nour        | Famille sous la neige, chapitre 1, scène B1   | `b1.webp`, `b1-famille.webp` et `b2-neige.webp`. Le décor, la famille et la neige sont intégrés comme éléments séparés. Dessins par Nour.                                         |
| Rada        | Bataille dans la vallée, chapitre 6, scène A1 | `village-brulant-a1.webp`, `foule-guerre-a1.webp` et les deux calques des ennemis. Le décor, le groupe de personnages et les combattants sont animés séparément. Dessins par Rada |

## 8. Les choix technologiques

- **Chargement des données** : `fetch()` récupère les chapitres dans le fichier JSON et les données externes à la fin du récit.
- **Défilement** : GSAP et ScrollTrigger pilotent les scènes des premiers chapitres. Les animations CSS liées au défilement servent notamment au déplacement des personnages, à l’apparition de la lettre et aux zooms des derniers chapitres.
- **Texte** : SplitText permet d’animer séparément les mots de certains paragraphes.
- **Navigation** : Deux composants Vue chargés par CDN affichent le navigateur de chapitres et la barre de progression.
- **Déploiement** : Le récit est publié sur [GitHub Pages](https://tighzanour.github.io/recit-defilant-nour-rada/).

## 9. Le calendrier de l’équipe

| Date              | Nour                                                      | Rada                                                            |
| ----------------- | --------------------------------------------------------- | --------------------------------------------------------------- |
| 28 au 30 octobre  | Structure de base et mise à jour du cahier                | Mise à jour du PDF du storyboard                                |
| 20 au 27 novembre | Barre de progression Vue                                  | Navigateur de chapitres Vue                                     |
| 4 décembre        | Intégration de l’API et animation des nombres/compteurs   |                                                                 |
| 8 au 9 décembre   | Transfert des chapitres 1 à 3 vers les modules et le JSON | Intégration des chapitres 4 à 6 et fininalisation du chapitre 6 |
| 16 décembre       | Ajustement des détails manquants et remise                |                                                                 |

## 10. Les risques et le plan B

1. **Bug API** : La dataviz affichera une version récente des statistiques.
2. **Manque de temps** : La longueur des chapitres et la quantité de médias sera réduite.
