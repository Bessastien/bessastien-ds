# bessastien-ds

Le design system « pâte à modeler pastel » de [bessastien.fr](https://bessastien.fr) : des formes douces, des couleurs bonbon, des éléments penchés, sans relief dur.

C'est une bibliothèque Angular (composants standalone, signals) avec sa vitrine Storybook.

## Ce qu'il contient

- **Jetons** (`styles/tokens.css`) : couleurs jour et nuit, polices, espacements, formes, inclinaisons, mouvement.
- **Composants** : bouton, badge, interrupteur élastique, sélecteur de langue, carte, message, titre en pâte.

## Utiliser dans une application Angular

```bash
bun add bessastien-ds
```

Ajoute les polices dans `index.html` :

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Coiny&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet" />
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
bun run build            # construit la bibliothèque dans dist/ds
```

## Licence

MIT
