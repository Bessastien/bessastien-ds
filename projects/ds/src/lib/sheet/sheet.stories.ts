import preview from '../../../.storybook/preview';
import { expect, waitFor, within } from 'storybook/test';
import { BsButton } from '../button/button';
import { BsLanguageSwitcher } from '../language-switcher/language-switcher';
import { BsSheet } from './sheet';

const meta = preview.meta({
  title: 'Composants/Panneau du bas',
  component: BsSheet,
  args: { title: 'Menu', open: false },
  render: (args) => ({
    props: {
      ...args,
      lang: 'fr',
      langs: [
        { code: 'fr', label: 'Français' },
        { code: 'en', label: 'English' },
      ],
    },
    moduleMetadata: { imports: [BsButton, BsLanguageSwitcher] },
    template: `
      <button bsButton variant="ink" (click)="open = true">Ouvrir le menu</button>
      <bs-sheet [title]="title" [(open)]="open">
        <bs-language-switcher [languages]="langs" [(current)]="lang" />
        <button bsButton variant="primary" (click)="open = false">Fermer</button>
      </bs-sheet>`,
  }),
});

export const Panneau = meta.story({
  name: 'Panneau',
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ouvrir le menu' }));
    const dialog = within(canvasElement.ownerDocument.body).getByRole('dialog', { name: 'Menu' });
    await waitFor(() => expect(dialog).toBeVisible());
    // Échap ferme aussi le panneau, mais un faux appui clavier ne le déclenche pas : on teste le bouton.
    await userEvent.click(within(dialog).getByRole('button', { name: 'Fermer' }));
    await waitFor(() => expect(dialog).not.toBeVisible());
  },
});
