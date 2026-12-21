import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type React from 'react';
import { userEvent, within } from 'storybook/test';

import { Navigation } from './Navigation';

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  argTypes: {
    active: {
      control: 'select',
      options: ['none', 'work', 'about', 'contact'],
      mapping: { none: undefined, work: 'work', about: 'about', contact: 'contact' },
      description: 'On the site the active item comes from the route. Storybook is always on `/`, so choose it here.',
    },
    unavailable: {
      control: 'check',
      options: ['work', 'about', 'contact'],
      description: 'Checked items are shown but are not links.',
    },
    hidden: {
      control: 'check',
      options: ['work', 'about', 'contact'],
      description: 'Checked items are left out of the menu. The site has none checked.',
    },
    cvAvailable: { control: 'boolean', description: 'Off: there is no CV file yet, as on the site now.' },
  },
  args: { active: undefined, unavailable: [], hidden: [], cvAvailable: false },
  parameters: {
    controls: { include: ['active', 'unavailable', 'hidden', 'cvAvailable'] },
  },
  // Page content below the header, to show that the open menu covers it instead of pushing it down.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-4">
        <Story />
        <p className="text-lead text-ink">Page content</p>
        <p className="text-body text-ink-muted">
          Sample page content. On a narrow screen, open the menu: it appears over this text.
        </p>
        <p className="text-body text-ink-muted">The text stays where it is.</p>
        <p className="text-body text-ink-muted">Press Escape to close the menu.</p>
      </div>
    ),
  ],
  render: ({ cvAvailable, ...args }) => <Navigation {...args} cvHref={cvAvailable ? '/cv.pdf' : null} />,
} satisfies Meta<React.ComponentProps<typeof Navigation> & { cvAvailable: boolean }>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

// Pinned states, for checking the header on each page (desktop width, from 1024px) and the narrow menu without touching the controls.
// Storybook has no router, so the open page is chosen with `active`, as the route does on the site.
const desktop = { viewport: { value: 'desktop', isRotated: false } };

export const Home: Story = {
  name: 'Page: / (no active item)',
  args: { active: undefined },
  globals: desktop,
};

export const Work: Story = {
  name: 'Page: /work',
  args: { active: 'work' },
  globals: desktop,
};

export const About: Story = {
  name: 'Page: /about',
  args: { active: 'about' },
  globals: desktop,
};

export const Contact: Story = {
  name: 'Page: /contact',
  args: { active: 'contact' },
  globals: desktop,
};

const mobile = { viewport: { value: 'mobile1', isRotated: false } };

export const MobileMenuClosed: Story = {
  name: 'Mobile: menu closed',
  args: { active: 'about' },
  globals: mobile,
};

export const MobileMenuOpen: Story = {
  name: 'Mobile: menu open',
  args: { active: 'about' },
  globals: mobile,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Menu' }));
  },
};
