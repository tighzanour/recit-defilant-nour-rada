# Cahier de charges : L'autre côté

**Équipe** : Nour Tighza, Rada Ben Maiz

**Thème** : Fiction

**Brainstorm FigJam** : [brainstorm](https://www.figma.com/board/nTFqfUiqsIPuZoVTESW0tV/brainstorming)

**Storyboard Figma** : [storyboard](https://www.figma.com/design/ukPbzcwneeAA41fdFMrGVJ/Storyboard)

## 1. Le concept

Notre réçit parle de la guerre, précisemment des similarités chez deux camps qui sont en conflit. Le visiteur est poussé à retenir qu'il n'y a pas vraiment de gentil ou de méchant dans une guerre, mais que c'est plus complexe. La majorité des personnes impliqués dans une guerre cherchent surtout à survivre. L'idée s'adresse à toute personne qui ne connait pas la philosophie des conflits humains.

**En une phrase** : Deux camps sont en guerre et se battent pour défendre ce qui leur est chère pendant qu'un 3ème camp issu d'un mélange de ces camps surgit, montrant la complexité emotionnelle des conflits.

## 2. Le storyboard

[Le lien Figma]

Le récit commence en présentant le point de vue du premier camp, montrant des moments chaleureux et joyeux. Le point culminant est lorsque les personnages principaux des deux camps ennemis se rencontrent et se battent. La fin montre un troisième individu, issu d'un mélange des deux camps.

## 3. Les chapitres (À ajuster)

| #   | Titre               | Ce que le chapitre raconte                                                                                                                                                                  | Animation signature                                                                                | Technique            | Médias                                              | Responsable |
| --- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------- | ----------- |
| 1   | Un moment de paix   | Dans le camp BLEU, un père partage un repas chaleureux avec sa famille. On découvre leur quotidien et on s'attache aux personnages.                                                         | La caméra descend progressivement vers la maison et révèle la famille à table.                     | CSS au défilement    | Décor de village, maison et personnages en calques  | Nour        |
| 2   | L'ennemi approche   | Le village BLEU est attaqué par le camp ROUGE. Les habitants paniquent et le personnage principal tente de protéger sa famille.                                                             | Des silhouettes de soldats rouges apparaissent progressivement dans le décor.                      | IntersectionObserver | Décor du village, soldats et fumée                  | Nour        |
| 3   | Le sacrifice        | Le père BLEU doit abandonner sa famille pour aller se battre. Il promet de revenir et rejoint les combats.                                                                                  | Le personnage s'éloigne de sa maison tandis que celle-ci disparaît derrière lui.                   | CSS au défilement    | Personnage, maison et paysage en calques            | Nour        |
| 4   | Le héros            | En plein combat, le personnage BLEU vole un tank ennemi et sauve son village. Une explosion élimine des soldats rouges. On célèbre sa victoire.                                             | Le tank avance au défilement, puis tire et déclenche une explosion. Section épinglée.              | GSAP + ScrollTrigger | Tank, champ de bataille et explosion                | Nour        |
| 5   | De l'autre côté     | Retour dans le passé, cette fois du point de vue ROUGE. On découvre une mère et son fils vivant paisiblement. Le camp considéré comme ennemi possède lui aussi une famille et une histoire. | Le décor du champ de bataille laisse progressivement place à une maison rouge chaleureuse.         | CSS au défilement    | Maison rouge, mère et fils                          | Rada        |
| 6   | Le devoir           | Le fils ROUGE est appelé à rejoindre l'armée. Sa mère tente de le retenir, mais il doit partir. On comprend qu'il ne souhaite pas nécessairement cette guerre.                              | Le fils s'éloigne progressivement de sa mère vers les soldats qui l'attendent.                     | IntersectionObserver | Personnages, maison et soldats                      | Rada        |
| 7   | La vérité           | On revit l'explosion du tank BLEU, mais du point de vue ROUGE. On découvre que le soldat tué était le fils qui venait de quitter sa mère. La victoire héroïque devient une tragédie.        | La scène révèle progressivement le visage du soldat mort, permettant de reconnaître le fils rouge. | IntersectionObserver | Champ de bataille, soldat rouge et portrait du fils | Rada        |
| 8   | Le troisième regard | La caméra s'éloigne du champ de bataille. Sur une montagne, un mystérieux personnage MAUVE observe les deux camps. Son identité et ses intentions restent inconnues.                        | Dézoom progressif révélant le personnage mauve sur la montagne.                                    | GSAP + ScrollTrigger | Paysage en calques, montagne et silhouette mauve    | Rada        |

**Vérification :**

- 8 chapitres, 4 par personne.
- Les trois techniques sont utilisées : CSS au défilement, GSAP + ScrollTrigger et IntersectionObserver.
- Une seule animation signature par chapitre.
- Une seule section épinglée : chapitre 4.
- Chaque membre réalise des animations et des scènes qui lui sont propres.
- Les médias restent principalement des images en calques, sans nécessiter de 3D complexe.

**Intention narrative :** Amener le spectateur à s'attacher au camp BLEU, puis lui montrer les conséquences de ses actions du point de vue ROUGE. La dernière scène avec le personnage MAUVE laisse planer un doute sur le conflit et sur la notion de héros ou d'ennemi.

## 4. La matrice de responsabilités

| Élément                                             | Responsable | Ce que ça comprend                                                                                     |
| --------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------ |
| Chapitres 1, 2, 3 et 4                              | Nour        | Contenu, intégration HTML/CSS et animations du camp BLEU                                               |
| Chapitres 5, 6, 7 et 8                              | Rada        | Contenu, intégration HTML/CSS et animations du camp ROUGE et de la conclusion                          |
| Média animable 1 : SVG en calques                   | Nour        | Préparation et animation des décors et personnages du camp BLEU                                        |
| Média animable 2 : SVG en calques                   | Rada        | Préparation et animation des décors et personnages du camp ROUGE                                       |
| Composant Vue : barre de progression                | Nour        | Barre indiquant la progression du défilement et le chapitre actuel                                     |
| _Fetch_ externe et dataviz                          | Rada        | Récupération de données depuis une API externe et création d'une visualisation simple liée à la guerre |
| Chargement des chapitres (JSON)                     | Nour        | Organisation des données JSON et chargement du contenu des chapitres                                   |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble    | Structure HTML principale, styles communs, responsive et intégration finale                            |

**Répartition :** 4 chapitres par personne, un média animable individuel et des fonctionnalités JavaScript distinctes. La structure commune et les tests finaux seront réalisés ensemble.

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans notre fichier JSON :

```json
{
  "id": 1,
  "titre": "Un moment de paix",
  "camp": "bleu",
  "texte": "Dans un village paisible, une famille du camp BLEU partage un repas chaleureux.",
  "medias": [
    {
      "type": "image",
      "src": "assets/images/bleu/maison.webp",
      "alt": "Maison familiale du camp bleu"
    },
    {
      "type": "image",
      "src": "assets/images/bleu/famille.webp",
      "alt": "Famille réunie autour de la table"
    }
  ],
  "animation": "zoom"
}
```

**Explication :**

Nous avons ajouté la propriété `camp` pour identifier le point de vue (bleu, rouge ou mauve) et `animation` pour associer chaque chapitre à son animation principale. Les autres propriétés permettent d'organiser le texte et les médias afin de faciliter leur chargement et leur intégration dans le site.

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
| ----- | -------- | ---------------------------- | ------ | ----------- |
|       |          |                              |        |             |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

- GSAP + ScrollTrigger : Pour synchroniser les animations avec le défilement, notamment le déplacement du tank, l'explosion et le dézoom final révélant le personnage mauve.

- Vue.js (CDN) : Pour créer une barre de progression indiquant où le spectateur se trouve dans les huit chapitres, sans installation complexe.

- Hébergement : GitHub Pages, pour publier gratuitement le site directement depuis notre dépôt GitHub et faciliter le travail en équipe.

- Autres : CSS au défilement pour les mouvements simples et les parallaxes, IntersectionObserver pour faire apparaître des éléments à l'écran, et fetch() pour charger les chapitres JSON et les données externes. Nous éviterons les bibliothèques supplémentaires non nécessaires.

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
| ------- | -------- | -------- |
| 23 oct. |          |          |
| 28 oct. |          |          |
| 4 nov.  |          |          |
| 11 nov. |          |          |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
