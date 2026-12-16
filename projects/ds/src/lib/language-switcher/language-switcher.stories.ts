import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { BsLanguageSwitcher } from './language-switcher';

const languages = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'zh', label: '中文' },
];

const meta = preview.meta({
  title: 'Composants/Sélecteur de langue',
  component: BsLanguageSwitcher,
  argTypes: { variant: { control: 'inline-radio', options: ['underline', 'tilted'] } },
  args: { languages, current: 'fr', variant: 'underline' },
  render: (args) => ({
    props: args,
    template: `<bs-language-switcher [languages]="languages" [(current)]="current" [variant]="variant" />`,
  }),
});

export const Souligne = meta.story({
  name: 'Souligné',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /English/ }));
    await expect(canvas.getByRole('button', { name: /English/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  },
});
export const BadgesPenches = meta.story({
  name: 'Badges penchés',
  args: { variant: 'tilted' },
});
