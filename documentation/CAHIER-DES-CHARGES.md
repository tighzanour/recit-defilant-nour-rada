# Cahier de charges : L'autre côté

**Équipe** : Nour Tighza, Rada Ben Maiz

**Thème** : Fiction

**Brainstorm FigJam** : [brainstorm](https://www.figma.com/board/nTFqfUiqsIPuZoVTESW0tV/brainstorming)

**Storyboard Figma** : [storyboard](https://www.figma.com/design/ukPbzcwneeAA41fdFMrGVJ/Storyboard)

## 1. Le concept

Notre réçit parle de la guerre, précisemment des similarités chez deux camps qui sont en conflit. Le visiteur est poussé à retenir qu'il n'y a pas vraiment de gentil ou de méchant dans une guerre, mais que c'est plus complexe. La majorité des personnes impliqués dans une guerre cherchent surtout à survivre. L'idée s'adresse à toute personne qui ne connait pas la philosophie des conflits humains.

**En une phrase** : Deux camps sont en guerre et se battent pour défendre ce qui leur est chère pendant qu'un 3ème camp issu d'un mélange de ces camps surgit, montrant la complexité emotionnelle des conflits.

## 2. Le storyboard

[storyboard](https://www.figma.com/design/ukPbzcwneeAA41fdFMrGVJ/Storyboard)

Le récit commence en présentant le point de vue du premier camp, montrant des moments chaleureux et joyeux. Le point culminant est lorsque les personnages principaux des deux camps ennemis se rencontrent et se battent. La fin montre un troisième individu, issu d'un mélange des deux camps.

## 3. Les chapitres

| #   | Titre                | Ce que le chapitre raconte                                                                                                                                                                                                                 | Animation signature                                                                  | Technique            | Médias                                                                           | Responsable |
| --- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | -------------------- | -------------------------------------------------------------------------------- | ----------- |
| 1   | Un moment de paix    | On découvre le village BLEU et ses habitants. Un père et son enfant partagent un moment affectueux, puis on découvre leur quotidien familial autour d'un repas. Le spectateur s'attache aux personnages.                                   | Zoom progressif vers le village BLEU, passant d'un plan éloigné à un plan rapproché. | CSS au défilement    | Village en pixel art, tentes, neige, père, enfant et famille en calques          | Nour        |
| 2   | L'ennemi approche    | Le conflit entre les deux camps est présenté. Les personnages ROUGES apparaissent comme une menace pour les BLEUS. Un personnage bleu se retrouve confronté à un ennemi armé.                                                              | Deux calques du décor glissent en directions opposées pour révéler la confrontation. | GSAP + ScrollTrigger | Personnages bleus et rouges, armes, décor de combat en calques                   | Nour        |
| 3   | Le héros             | Un personnage BLEU affronte et blesse mortellement un adversaire ROUGE. Il poursuit son combat, tandis que le village est en flammes. Les habitants bleus célèbrent leur victoire et le personnage devient un héros à leurs yeux.          | Le personnage bleu lève son arme progressivement pendant le défilement.              | GSAP + ScrollTrigger | Personnages, épée, foule, village en flammes et lune                             | Nour        |
| 4   | De l'autre côté      | Retour dans le passé, du point de vue ROUGE. On découvre une famille de démons vivant paisiblement. Un enfant doit quitter sa mère pour rejoindre l'armée. Sa mère est bouleversée par son départ.                                         | Zoom lent sur le visage attristé de la mère, accentuant son émotion.                 | CSS au défilement    | Village rouge, famille, mère, enfant et lettre de l'armée                        | Rada        |
| 5   | Le prix de la guerre | On revient au combat. On découvre un personnage ROUGE grièvement blessé, puis les conséquences de l'affrontement. Une goutte de sang tombe sur une épée. Le personnage BLEU découvre la violence de ses propres actions.                   | Une goutte de sang tombe progressivement du personnage blessé vers l'épée.           | IntersectionObserver | Personnages bleus et rouges, blessure, goutte de sang, épée et champ de bataille | Rada        |
| 6   | Le troisième regard  | Le champ de bataille est montré après les affrontements. La caméra s'éloigne et révèle un groupe de mystérieux personnages MAUVES qui observe le conflit depuis une montagne. Leur rôle reste inconnu et la scène se termine dans le noir. | Zoom progressif vers les silhouettes MAUVES au loin, avant un fondu au noir.         | GSAP + ScrollTrigger | Champ de bataille, flammes, montagne, silhouettes mauves et décor en calques     | Rada        |

**Vérification :**

- 6 chapitres, 3 par personne.
- Les trois techniques sont utilisées : CSS au défilement, GSAP + ScrollTrigger et IntersectionObserver.
- Une animation signature principale par chapitre.
- Maximum de 2 sections épinglées, si nécessaires.
- Chaque membre réalise les animations et l'intégration de ses chapitres.
- Les animations secondaires (neige, apparitions de texte, fondus) servent à accompagner les scènes sans devenir des animations signatures supplémentaires.

**Vérification :**

- 8 chapitres, 4 par personne.
- Les trois techniques sont utilisées : CSS au défilement, GSAP + ScrollTrigger et IntersectionObserver.
- Une seule animation signature par chapitre.
- Une seule section épinglée : chapitre 4.
- Chaque membre réalise des animations et des scènes qui lui sont propres.
- Les médias restent principalement des images en calques, sans nécessiter de 3D complexe.

**Intention narrative :** Amener le spectateur à s'attacher au camp BLEU, puis lui montrer les conséquences de ses actions du point de vue ROUGE. La dernière scène avec le personnage MAUVE laisse planer un doute sur le conflit et sur la notion de héros ou d'ennemi.

## 4. La matrice de responsabilités

| Élément                                             | Responsable | Ce que ça comprend                                                                                           |
| --------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------ |
| Chapitres 1, 2 et 3                                 | Nour        | Contenu, intégration HTML/CSS et animations du camp BLEU, du village et des combats                          |
| Chapitres 4, 5 et 6                                 | Rada        | Contenu, intégration HTML/CSS et animations du camp ROUGE, des conséquences de la guerre et de la conclusion |
| Média animable 1 : SVG en calques                   | Nour        | Préparation et animation des décors, personnages et éléments du camp BLEU                                    |
| Média animable 2 : SVG en calques                   | Rada        | Préparation et animation des personnages du camp ROUGE et des décors de la conclusion                        |
| Composant Vue : barre de progression                | Nour        | Barre indiquant la progression du défilement et le chapitre actuel                                           |
| _Fetch_ externe et dataviz                          | Rada        | Récupération de données depuis une API externe et création d'une visualisation simple liée à la guerre       |
| Chargement des chapitres (JSON)                     | Nour        | Organisation des données JSON et chargement du contenu des six chapitres                                     |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble    | Structure HTML principale, styles communs, responsive et intégration finale                                  |

### Extension GSAP : SplitText, chapitre [numéro] [Prénom] Permettre au texte d'apparaitre de façon fluide.

**Répartition :** 3 chapitres par personne, un média animable individuel et des fonctionnalités JavaScript distinctes. La structure commune et les tests finaux seront réalisés ensemble.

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

1. **Animations trop complexes :** Si les animations GSAP ou les transitions prennent trop de temps, nous simplifierons les mouvements avec des fondus (`opacity`) et des déplacements (`transform`) en CSS.

2. **Création des médias trop longue :** Si la préparation des personnages et des décors en calques demande trop de travail, nous réduirons le nombre de calques et privilégierons les images fixes avec quelques éléments animés.

3. **Problèmes d'intégration et de responsive :** Si certaines animations fonctionnent mal sur mobile ou provoquent des conflits entre nos fichiers, nous utiliserons des versions simplifiées des animations et conserverons une mise en page adaptée à tous les écrans.

**Priorité :** Terminer les 6 chapitres et assurer une narration complète et fonctionnelle avant d'ajouter des animations secondaires ou des effets visuels supplémentaires.
