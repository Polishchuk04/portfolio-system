import type { Meta, StoryObj } from '@storybook/nextjs-vite';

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
  },
  args: { active: 'work' },
  parameters: {
    controls: { include: ['active'] },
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
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
