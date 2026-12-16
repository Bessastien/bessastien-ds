import preview from '../../../.storybook/preview';
import { BsTimeline } from './timeline';

const meta = preview.meta({
  title: 'Composants/Parcours',
  component: BsTimeline,
  args: {
    quiet: false,
    items: [
      {
        period: '2028',
        title: 'Stage à l’étranger',
        place: 'Pays à définir',
        detail: 'Du 21 février à fin août.',
        tone: 'mint',
      },
      {
        period: '2025',
        title: 'Nuit de l’Info',
        place: 'En équipe',
        detail: 'Un site construit en une nuit.',
        tone: 'lilac',
      },
      {
        period: '2024 à aujourd’hui',
        title: 'ESIGELEC',
        place: 'École d’ingénieurs',
        detail: 'Cycle ingénieur, informatique.',
        tone: 'peach',
      },
    ],
  },
});

export const Principal = meta.story({ name: 'Principal' });

/** Pour les expériences hors informatique : présentes, mais pas mises en avant. */
export const Discret = meta.story({
  name: 'Discret',
  args: {
    quiet: true,
    items: [
      { period: 'Été 2024', title: 'Animation', place: 'Capfun', tone: 'white' },
      { period: 'Été 2023', title: 'Logistique', place: 'STEF', tone: 'white' },
      { period: '2022', title: 'Accueil', place: 'DGFIP', tone: 'white' },
    ],
  },
});
