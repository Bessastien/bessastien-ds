import { createElement as h, Fragment } from 'react';
import { Controls, Description, Primary, Stories, Subtitle, Title } from '@storybook/addon-docs/blocks';

/**
 * Page de doc de chaque composant : la première histoire en grand avec ses réglages,
 * puis les autres histoires, sans répéter la première.
 */
export function DocsPage() {
  return h(
    Fragment,
    null,
    h(Title),
    h(Subtitle),
    h(Description),
    h(Primary),
    h(Controls),
    h(Stories, { includePrimary: false, title: 'Variantes' }),
  );
}
