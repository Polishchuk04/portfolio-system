import tailwindcss from '@tailwindcss/vite';
import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/nextjs-vite',
  // Storybook adds public/ to its static files. The build goes to public/storybook,
  // so that would copy the output into itself. Stories use imported images only.
  // So keep Storybook's own default folders (the interface fonts in /sb-common-assets)
  // and drop only the public/ folder, which is the one mapped to the site root.
  staticDirs: async (defaults) =>
    (defaults ?? []).filter((dir) => typeof dir === 'string' || dir.to !== '/'),
  // Next.js runs Tailwind through Turbopack, but Storybook runs on Vite.
  viteFinal: async (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    return config;
  },
});
