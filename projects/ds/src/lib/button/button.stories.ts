import preview from '../../../.storybook/preview';
import { BsButton } from './button';

const meta = preview.meta({
  title: 'Composants/Bouton',
  component: BsButton,
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ink', 'outline'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
  args: { variant: 'primary', size: 'md' },
  render: (args) => ({
    props: args,
    template: `<button bsButton [variant]="variant" [size]="size">Voir les projets</button>`,
  }),
});

export const Principal = meta.story({ name: 'Principal' });
export const Secondaire = meta.story({
  name: 'Secondaire',
  args: { variant: 'secondary' },
});
export const Encre = meta.story({
  name: 'Encre',
  args: { variant: 'ink' },
});
export const Contour = meta.story({
  name: 'Contour',
  args: { variant: 'outline' },
});

export const TousLesBoutons = meta.story({
  name: 'Tous les boutons',
  render: () => ({
    template: `
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
        <button bsButton variant="primary">Voir les projets</button>
        <button bsButton variant="secondary">Télécharger le CV</button>
        <button bsButton variant="ink">Contact</button>
        <button bsButton variant="outline">Me contacter</button>
        <a bsButton variant="primary" href="#">Un lien en bouton</a>
        <button bsButton disabled>Désactivé</button>
        <button bsButton size="sm" variant="secondary">Petit</button>
      </div>`,
  }),
});
