import preview from '../../../.storybook/preview';
import { BsSquishText } from './squish-text';

const meta = preview.meta({
  title: 'Composants/Titre en pâte',
  component: BsSquishText,
  args: { text: 'Sébastien' },
  render: (args) => ({
    props: args,
    template: `<h1 style="font-size:clamp(3rem,12vw,9rem);color:var(--bs-accent)"><bs-squish-text [text]="text" /></h1>`,
  }),
});

/** Passe la souris sur les lettres. */
export const Signature = meta.story({ name: 'Signature' });
export const Phrase = meta.story({
  name: 'Phrase',
  args: { text: "Salut, moi c'est Sébastien." },
});
