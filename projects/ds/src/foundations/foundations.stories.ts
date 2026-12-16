import preview from '../../.storybook/preview';

const swatches = [
  ['--bs-peach', 'Pêche'],
  ['--bs-mint', 'Menthe'],
  ['--bs-lilac', 'Lilas'],
  ['--bs-butter', 'Beurre'],
  ['--bs-sky', 'Ciel'],
  ['--bs-tomato', 'Tomate (accent)'],
  ['--bs-bg', 'Fond'],
  ['--bs-surface', 'Surface'],
  ['--bs-text', 'Texte'],
];

const meta = preview.meta({ title: 'Fondations' });

export const Couleurs = meta.story({
  render: () => ({
    props: { swatches },
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px">
        @for (s of swatches; track s[0]) {
          <div style="display:flex;flex-direction:column;gap:6px">
            <div [style.background]="'var(' + s[0] + ')'" style="height:84px;border-radius:var(--bs-radius-md);box-shadow:inset 0 0 0 2px var(--bs-line)"></div>
            <strong>{{ s[1] }}</strong>
            <code style="font-size:13px;color:var(--bs-text-muted)">{{ s[0] }}</code>
          </div>
        }
      </div>`,
  }),
});

export const Typographie = meta.story({
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:720px">
        <h1 style="font-size:var(--bs-title-lg)">Coiny pour les titres</h1>
        <h2 style="font-size:var(--bs-title-md)">Un titre moyen</h2>
        <h3 style="font-size:var(--bs-title-sm)">Un petit titre</h3>
        <p style="margin:0;font-size:var(--bs-text-lg)">Outfit pour le texte courant. Développeur front, je cherche un stage à l'étranger de février à août 2028.</p>
        <p style="margin:0;color:var(--bs-text-muted)">Texte secondaire, pour les détails et les légendes.</p>
      </div>`,
  }),
});

export const Formes = meta.story({
  render: () => ({
    template: `
      <div style="display:flex;gap:24px;flex-wrap:wrap;align-items:center">
        <div style="width:160px;height:110px;background:var(--bs-peach);border-radius:var(--bs-radius-blob);transform:rotate(var(--bs-tilt-sm))"></div>
        <div style="width:160px;height:110px;background:var(--bs-mint);border-radius:var(--bs-radius-blob-alt);transform:rotate(var(--bs-tilt-sm-alt))"></div>
        <div style="width:160px;height:48px;background:var(--bs-lilac);border-radius:var(--bs-radius-pill)"></div>
      </div>
      <p style="color:var(--bs-text-muted)">Coins tous différents, légère inclinaison, jamais de relief dur.</p>`,
  }),
});
