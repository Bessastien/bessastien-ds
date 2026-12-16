import preview from '../../../.storybook/preview';
import { BsButton } from '../button/button';
import { BsRubble } from './rubble';

const meta = preview.meta({
  title: 'Composants/Éboulis',
  component: BsRubble,
  args: { label: '404' },
});

export const Tas = meta.story({ name: 'Tas' });

/** La page 404 complète, comme sur la maquette. */
export const Page404 = meta.story({
  name: 'Page 404',
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [BsButton] },
    template: `
      <section style="background:var(--bs-lilac);color:var(--bs-on-pastel);border-radius:32px;padding:40px 44px;display:flex;gap:40px;align-items:center;flex-wrap:wrap;overflow:hidden">
        <div style="display:flex;flex-direction:column;gap:14px;max-width:480px">
          <span style="font-weight:600">Page introuvable (404)</span>
          <h1 style="font-size:4rem">Ce mur s'est effondré.</h1>
          <p style="margin:0;font-size:1.125rem">La page que tu cherches n'existe pas, ou plus. Les trois autres murs tiennent toujours debout.</p>
          <a bsButton variant="ink" href="#" style="align-self:flex-start">Retour à l'accueil</a>
        </div>
        <bs-rubble [label]="label" />
      </section>`,
  }),
});
