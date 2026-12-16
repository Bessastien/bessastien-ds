import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'bessastien-ds',
    brandUrl: 'https://bessastien.fr',
    fontBase: '"Outfit", system-ui, sans-serif',
    colorPrimary: '#ff8e6a',
    colorSecondary: '#1b1442',
    appBg: '#fff6fb',
    appContentBg: '#ffffff',
    appBorderColor: '#e4d9ff',
    appBorderRadius: 20,
    textColor: '#1b1442',
    barSelectedColor: '#ff8e6a',
  }),
});
