import preview from '../../../.storybook/preview';
import { BsLogo } from './logo';

const meta = preview.meta({
  title: 'Composants/Logo',
  component: BsLogo,
  argTypes: {
    tone: { control: 'inline-radio', options: ['peach', 'lilac', 'ink'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { tone: 'peach', size: 'lg' },
});

export const Peche = meta.story({ name: 'Pêche' });

export const TousLesLogos = meta.story({
  name: 'Tous les logos',
  render: () => ({
    template: `
      <div style="display:flex;gap:28px;align-items:flex-end;padding:12px">
        <bs-logo size="lg" />
        <bs-logo size="lg" tone="lilac" />
        <bs-logo size="lg" tone="ink" />
        <bs-logo />
        <bs-logo size="sm" />
      </div>`,
  }),
});
