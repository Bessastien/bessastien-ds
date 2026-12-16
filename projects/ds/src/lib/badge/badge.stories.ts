import preview from '../../../.storybook/preview';
import { BsBadge } from './badge';

const meta = preview.meta({
  title: 'Composants/Badge',
  component: BsBadge,
  argTypes: {
    tone: { control: 'select', options: ['white', 'peach', 'mint', 'lilac', 'butter', 'sky'] },
  },
  args: { tone: 'white' },
  render: (args) => ({ props: args, template: `<bs-badge [tone]="tone">Angular</bs-badge>` }),
});

export const Blanc = meta.story({ name: 'Blanc' });

export const Technos = meta.story({
  name: 'Technos',
  render: () => ({
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <bs-badge tone="peach">Angular</bs-badge>
        <bs-badge tone="mint">Supabase</bs-badge>
        <bs-badge tone="lilac">TypeScript</bs-badge>
        <bs-badge tone="butter">Figma</bs-badge>
        <bs-badge tone="sky">Java</bs-badge>
        <bs-badge>Python</bs-badge>
      </div>`,
  }),
});
