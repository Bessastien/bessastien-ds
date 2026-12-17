import '@fontsource/coiny/400.css';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import { addons } from 'storybook/manager-api';
import { bsTheme } from './theme';

addons.setConfig({
  theme: bsTheme,
  sidebar: { showRoots: true },
});
