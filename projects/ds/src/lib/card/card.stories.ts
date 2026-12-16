import preview from '../../../.storybook/preview';
import { BsBadge } from '../badge/badge';
import { BsCard } from './card';

const tones = ['white', 'peach', 'mint', 'lilac', 'butter', 'sky'];

const meta = preview.meta({
  title: 'Composants/Carte',
  component: BsCard,
  argTypes: {
    relief: { control: 'inline-radio', options: ['flat', 'outline', 'stacked'] },
    tone: { control: 'select', options: tones },
    behindTone: { control: 'select', options: tones },
    tilt: { control: 'text' },
  },
  args: { relief: 'flat', tone: 'peach', behindTone: 'mint', tilt: '-1.5deg' },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [BsBadge] },
    template: `
      <div style="max-width:340px;padding:24px">
        <bs-card [relief]="relief" [tone]="tone" [behindTone]="behindTone" [tilt]="tilt">
          <h3 style="font-size:26px">La Cosina</h3>
          <p style="margin:0">Site de partage de recettes, en PHP avec une architecture MVC.</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <bs-badge>PHP 8</bs-badge><bs-badge>MySQL</bs-badge>
          </div>
        </bs-card>
      </div>`,
  }),
});

export const Plate = meta.story({ name: 'Plate' });
export const Contour = meta.story({
  name: 'Contour',
  args: { relief: 'outline', tone: 'mint', tilt: '1.5deg' },
});
export const CarteDerriere = meta.story({
  name: 'Carte derrière',
  args: { relief: 'stacked', tone: 'lilac', behindTone: 'butter' },
});
