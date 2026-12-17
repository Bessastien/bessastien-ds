import '@fontsource/coiny/400.css';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import { definePreview } from '@storybook/angular-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import './docs.css';
import { bsTheme } from './theme';
import { DocsPage } from './docs-page';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: 'Jour ou nuit',
      toolbar: {
        title: 'Thème',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Jour' },
          { value: 'dark', title: 'Nuit' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (storyFn, context) => {
      document.documentElement.dataset['theme'] = context.globals['theme'] ?? 'light';
      return storyFn();
    },
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { theme: bsTheme, page: DocsPage },
    options: {
      storySort: { order: ['Accueil', 'Fondations', 'Composants', 'Mentions légales'] },
    },
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: 'error' },
  },
});
