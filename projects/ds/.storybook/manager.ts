import { addons } from 'storybook/manager-api';
import { bsTheme } from './theme';

addons.setConfig({
  theme: bsTheme,
  sidebar: { showRoots: true },
});
