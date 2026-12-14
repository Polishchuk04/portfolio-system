import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type React from 'react';

import { Navigation } from './Navigation';

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  argTypes: {
    active: {
      control: 'select',
      options: ['none', 'work', 'about', 'contact'],
      mapping: { none: undefined, work: 'work', about: 'about', contact: 'contact' },
    },
    unavailable: {
      control: 'check',
      options: ['work', 'about', 'contact'],
      description: 'Checked items are unavailable. The site now has About and Contact checked.',
    },
    cvAvailable: { control: 'boolean', description: 'Off: there is no CV file yet, as on the site now.' },
  },
  args: { active: 'work', unavailable: ['about', 'contact'], cvAvailable: false },
  parameters: {
    controls: { include: ['active', 'unavailable', 'cvAvailable'] },
  },
  // Page content below the header, to show that the open menu covers it instead of pushing it down.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-4">
        <Story />
        <p className="text-lead text-ink">Selected work</p>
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
