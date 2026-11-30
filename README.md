# Portfolio — Kaouther Abbas

Site statique bilingue (FR/EN) en HTML, CSS et JavaScript pur.
**Aucune dépendance à installer** (pas de Node.js, pas de npm, pas de build).

## Structure

```
portfolio/
├── index.html        Structure de la page (sections, navigation)
├── css/style.css     Design (couleurs, mise en page, animations, responsive)
├── js/main.js        Bascule FR/EN, animations + CONTENU (compétences, projets,
│                     expériences, formation, langues) sous forme de tableaux
├── assets/           Vos futurs fichiers (CV PDF, images)
└── README.md
```

## Lancer le site en local

**Option 1 : la plus simple.** Double-cliquez sur `index.html` : il s'ouvre dans le navigateur.

**Option 2 : VS Code (recommandé).**
1. Ouvrez le dossier `portfolio` dans VS Code (Fichier > Ouvrir le dossier).
2. Installez l'extension **Live Server** (Ritwick Dey).
3. Clic droit sur `index.html` > **Open with Live Server**. La page se recharge à chaque sauvegarde.

**Option 3 : serveur Python** (si Python est installé), dans le dossier `portfolio` :
```
python -m http.server 8000
```
puis ouvrez http://localhost:8000

> Une connexion Internet est nécessaire seulement pour charger les polices Google
> (Inter et Space Grotesk). Hors ligne, le site s'affiche avec les polices système.

## Modifier le contenu

- **Textes des sections About, Contact, Hero** : directement dans `index.html`.
  Chaque texte existe en deux versions : `<span class="fr">…</span><span class="en">…</span>`.
- **Compétences, projets, expériences, formation, langues** : dans `js/main.js`,
  tableaux `P` (projets), puis blocs `$('sk')`, `$('ex')`, `$('ed')`, `$('lg')`.
  Les textes bilingues s'écrivent `["version française", "English version"]`.
- **Couleurs** : variables en haut de `css/style.css` (`--acc` violet, `--acc2` bleu, `--bg` fond).

## Activer les boutons du CV

1. Copiez votre PDF dans `assets/`, par exemple `assets/CV_Kaouther_Abbas.pdf`.
2. Dans `index.html`, section `id="cv"`, remplacez `href="#cv"` par `href="assets/CV_Kaouther_Abbas.pdf"`
   sur les deux boutons, supprimez la classe `off` et `aria-disabled="true"`,
   et ajoutez `download` au bouton de téléchargement (et `target="_blank"` à celui de consultation).

## Ajouter des images (captures, schémas)

Placez-les dans `assets/` et référencez-les avec un chemin relatif :
`<img src="assets/mon-image.png" alt="Description">`.

## Publier en ligne (gratuit)

Le dossier peut être déployé tel quel sur **GitHub Pages**, **Netlify** ou **Vercel**
(glisser-déposer le dossier, aucun réglage de build).
