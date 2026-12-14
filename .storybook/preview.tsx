import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/nextjs-vite';
import { create } from 'storybook/theming/create';

import { inter, playfairDisplay } from '../src/app/fonts';
import '../src/app/globals.css';

// Same as layout.tsx: font variables on <html>, so they apply to stories and docs pages.
document.documentElement.classList.add(inter.variable, playfairDisplay.variable);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      // Without this, docs pages use Storybook's own font.
      theme: create({ base: 'light', fontBase: 'var(--font-sans)' }),
    },
  },
});
