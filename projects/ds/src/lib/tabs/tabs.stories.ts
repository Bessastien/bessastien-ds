import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { BsTabs } from './tabs';

const tabs = [
  { id: 'all', label: 'Tous' },
  { id: 'web', label: 'Web' },
  { id: 'design', label: 'Design' },
  { id: 'school', label: 'École' },
];

const meta = preview.meta({
  title: 'Composants/Onglets',
  component: BsTabs,
  argTypes: { variant: { control: 'inline-radio', options: ['pill', 'underline'] } },
  args: { tabs, selected: 'all', variant: 'pill', ariaLabel: 'Filtrer les projets' },
  render: (args) => ({
    props: args,
    template: `<div style="max-width:480px"><bs-tabs [tabs]="tabs" [(selected)]="selected" [variant]="variant" [ariaLabel]="ariaLabel" /></div>`,
  }),
});

export const Pastille = meta.story({
  name: 'Pastille',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Tous' }));
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Web' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tab', { name: 'Web' })).toHaveFocus();
  },
});
export const Souligne = meta.story({
  name: 'Souligné',
  args: { variant: 'underline' },
});
