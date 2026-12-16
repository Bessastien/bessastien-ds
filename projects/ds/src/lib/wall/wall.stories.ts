import preview from '../../../.storybook/preview';
import { BsWall } from './wall';

const meta = preview.meta({
  title: 'Composants/Mur',
  component: BsWall,
  argTypes: { tone: { control: 'select', options: ['peach', 'mint', 'lilac', 'butter', 'sky'] } },
  args: {
    heading: 'Portfolio',
    tone: 'peach',
    tilt: '-2.5deg',
    height: '380px',
    caption: 'portfolio.bessastien.fr',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:24px 24px 48px;width:340px">
        <a bsWall href="#" [heading]="heading" [tone]="tone" [tilt]="tilt" [height]="height" [caption]="caption">
          Mes projets, ce que j'y ai appris, mon CV.
        </a>
      </div>`,
  }),
});

export const Un = meta.story({ name: 'Un mur' });

/** Les trois murs du hub, posés sur leur sol. */
export const Hub = meta.story({
  name: 'Hub',
  parameters: { layout: 'fullscreen' },
  render: () => ({
    template: `
      <div style="position:relative;display:flex;align-items:flex-end;justify-content:center;gap:34px;flex-wrap:wrap;padding:48px 24px 58px">
        <a bsWall href="#" heading="Portfolio" tone="peach" tilt="-2.5deg" height="400px" caption="portfolio.bessastien.fr" style="width:300px">
          <span bsWallArt style="display:flex;flex-direction:column;gap:5px">
            <span style="width:96px;height:20px;background:var(--bs-tomato);border-radius:10px 14px 4px 4px"></span>
            <span style="width:130px;height:62px;background:var(--bs-tomato);border-radius:12px 16px 14px 10px"></span>
          </span>
          Mes projets, ce que j'y ai appris, mon CV.
        </a>
        <a bsWall href="#" heading="Design system" tone="mint" tilt="1.5deg" height="470px" caption="ds.bessastien.fr" style="width:300px">
          <span bsWallArt style="display:flex;gap:10px">
            <span style="width:52px;height:52px;background:var(--bs-tomato);border-radius:50% 46% 52% 48%"></span>
            <span style="width:52px;height:52px;background:#b59cff;border-radius:46% 54% 48% 52%"></span>
            <span style="width:52px;height:52px;background:#ffd24d;border-radius:52% 48% 50% 50%"></span>
          </span>
          Les couleurs, polices et composants qui font ce site.
        </a>
        <a bsWall href="#" heading="Lab" tone="lilac" tilt="-1deg" height="380px" caption="lab.bessastien.fr" style="width:300px">
          Petites expériences, prototypes, trucs pas finis.
        </a>
        <div aria-hidden="true" style="position:absolute;left:0;right:0;bottom:0;height:52px;background:#ffe3ef;border-top:6px solid #f7c9dc;z-index:-1"></div>
      </div>`,
  }),
});
