# bessastien-ds

Le design system « pâte à modeler pastel » de [bessastien.fr](https://bessastien.fr) : des formes douces, des couleurs bonbon, des éléments penchés, sans relief dur.

C'est une bibliothèque Angular (composants standalone, signals) avec sa vitrine Storybook.

## Ce qu'il contient

- **Jetons** (`styles/tokens.css`) : couleurs jour et nuit, polices, espacements, formes, inclinaisons, mouvement.
- **Composants** : bouton, badge, interrupteur élastique, sélecteur de langue, onglets, champ, carte, mur, message, panneau du bas, chargement, logo, parcours, éboulis et titre en pâte.
- **Storybook** à nos couleurs, avec une page d'accueil, une page de doc par composant et un bouton Jour/Nuit. Chaque histoire est testée, accessibilité comprise.

## Utiliser dans une application Angular

```bash
bun add bessastien-ds
```

Installe les polices, hébergées avec ton site (pas de Google Fonts) :

```bash
bun add @fontsource/coiny @fontsource/outfit
```

Puis importe-les dans ta feuille de styles :

```css
@import '@fontsource/coiny/400.css';
@import '@fontsource/outfit/400.css';
@import '@fontsource/outfit/600.css';
@import '@fontsource/outfit/700.css';
```

Charge les styles dans `angular.json` (`styles`) :

```json
"node_modules/bessastien-ds/styles/tokens.css",
"node_modules/bessastien-ds/styles/base.css"
```

Puis importe les composants :

```ts
import { BsButton, BsSwitch } from 'bessastien-ds';
```

```html
<button bsButton variant="primary">Voir les projets</button>
<bs-switch [(checked)]="nuit">Mode nuit</bs-switch>
```

Le mode nuit s'active avec `data-theme="dark"` sur `<html>`.

## Développer

Il faut [Bun](https://bun.sh) et Node 24.15 ou plus.

```bash
bun install
bun run storybook        # vitrine sur http://localhost:6006
bun run test             # tests unitaires
bunx storybook tools --config-dir projects/ds/.storybook test run --a11y   # tests des histoires et de l'accessibilité
bun run build            # construit la bibliothèque dans dist/ds
```

## Licence

MIT
