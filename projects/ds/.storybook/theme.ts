import { create } from 'storybook/theming';

/** Thème de l'interface Storybook, aux couleurs du design system. */
export const bsTheme = create({
  base: 'light',
  brandTitle: 'bessastien-ds',
  brandUrl: 'https://bessastien.fr',
  brandImage: './logo.svg',
  brandTarget: '_self',

  fontBase: '"Outfit", system-ui, sans-serif',
  fontCode: 'ui-monospace, "SF Mono", Menlo, monospace',

  colorPrimary: '#FF8E6A',
  colorSecondary: '#7B5CE0',

  appBg: '#FFF6FB',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFF6FB',
  appBorderColor: '#E4D9FF',
  appBorderRadius: 20,

  textColor: '#1B1442',
  textInverseColor: '#FFF6FB',
  textMutedColor: '#4A3F86',

  barTextColor: '#4A3F86',
  barHoverColor: '#1B1442',
  barSelectedColor: '#FF8E6A',
  barBg: '#FFFFFF',

  buttonBg: '#F3EEFF',
  buttonBorder: '#E4D9FF',
  booleanBg: '#F3EEFF',
  booleanSelectedBg: '#C9F4DF',
  inputBg: '#FFFFFF',
  inputBorder: '#E4D9FF',
  inputTextColor: '#1B1442',
  inputBorderRadius: 14,
});
