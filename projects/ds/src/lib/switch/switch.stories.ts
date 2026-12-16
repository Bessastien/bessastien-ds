import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { BsSwitch } from './switch';

const meta = preview.meta({
  title: 'Composants/Interrupteur',
  component: BsSwitch,
  args: { checked: false, disabled: false },
  render: (args) => ({
    props: args,
    template: `<bs-switch [(checked)]="checked" [disabled]="disabled">Mode nuit</bs-switch>`,
  }),
});

export const Eteint = meta.story({ name: 'Éteint' });
export const Allume = meta.story({
  name: 'Allumé',
  args: { checked: true },
});
export const Desactive = meta.story({
  name: 'Désactivé',
  args: { disabled: true },
});

export const Bascule = meta.story({
  name: 'Bascule',
  play: async ({ canvas, userEvent }) => {
    const sw = canvas.getByRole('switch', { name: 'Mode nuit' });
    await expect(sw).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(sw);
    await expect(sw).toHaveAttribute('aria-checked', 'true');
  },
});
