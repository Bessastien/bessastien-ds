import preview from '../../../.storybook/preview';
import { BsToast } from './toast';

const meta = preview.meta({
  title: 'Composants/Message',
  component: BsToast,
  argTypes: { variant: { control: 'inline-radio', options: ['pill', 'bubble'] } },
  args: { title: 'Message envoyé', detail: '', variant: 'pill' },
  render: (args) => ({
    props: args,
    template: `<div style="padding:16px"><bs-toast [title]="title" [detail]="detail" [variant]="variant" /></div>`,
  }),
});

export const Pilule = meta.story({ name: 'Pilule' });
export const Bulle = meta.story({
  name: 'Bulle',
  args: { variant: 'bubble', title: 'Bien reçu !', detail: 'Je te réponds sous 48 h.' },
});
