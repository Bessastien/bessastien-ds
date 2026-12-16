import preview from '../../../.storybook/preview';
import { BsButton } from '../button/button';
import { BsField, BsInput } from './field';

const meta = preview.meta({
  title: 'Composants/Champ',
  component: BsField,
  args: { label: 'Ton nom', hint: '', error: '' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [BsInput] },
    template: `
      <div style="max-width:380px">
        <bs-field [label]="label" [hint]="hint" [error]="error"><input bsInput placeholder="Ada Lovelace" /></bs-field>
      </div>`,
  }),
});

export const Simple = meta.story({ name: 'Simple' });
export const AvecAide = meta.story({
  name: 'Avec aide',
  args: { label: 'E-mail', hint: 'Je ne le partage avec personne.' },
});
export const EnErreur = meta.story({
  name: 'En erreur',
  args: { label: 'E-mail', error: "Il manque la fin de l'adresse, par exemple ada@mail.com." },
});

export const Formulaire = meta.story({
  name: 'Formulaire',
  render: () => ({
    moduleMetadata: { imports: [BsInput, BsButton] },
    template: `
      <form style="max-width:420px;display:flex;flex-direction:column;gap:18px" (submit)="$event.preventDefault()">
        <bs-field label="Ton nom"><input bsInput autocomplete="name" /></bs-field>
        <bs-field label="E-mail" hint="Pour que je puisse te répondre."><input bsInput type="email" autocomplete="email" /></bs-field>
        <bs-field label="Ton message"><textarea bsInput></textarea></bs-field>
        <button bsButton variant="primary" style="align-self:flex-start">Envoyer le message</button>
      </form>`,
  }),
});
