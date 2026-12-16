import preview from '../../../.storybook/preview';
import { BsLoader } from './loader';

const meta = preview.meta({
  title: 'Composants/Chargement',
  component: BsLoader,
  argTypes: { tone: { control: 'select', options: ['mint', 'peach', 'lilac', 'butter', 'sky'] } },
  args: { label: 'On pétrit la page…', tone: 'mint', size: '96px' },
});

export const Boule = meta.story({ name: 'Boule' });
export const Petite = meta.story({
  name: 'Petite',
  args: { size: '40px', tone: 'peach', label: 'Envoi…' },
});
