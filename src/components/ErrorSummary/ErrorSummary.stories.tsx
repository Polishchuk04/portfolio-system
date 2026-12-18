import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { FormField } from '../FormField/FormField';
import { ErrorSummary, type ErrorSummaryProps } from './ErrorSummary';

const meta = {
  title: 'Components/ErrorSummary',
  component: ErrorSummary,
  argTypes: {
    title: { control: 'text' },
    problems: {
      control: { type: 'inline-radio' },
      options: ['none', 'one', 'three'],
      description: 'Story only: how many fields have a problem.',
    },
  },
  args: { title: 'There is a problem', errors: [], problems: 'three' },
  parameters: { controls: { include: ['title', 'problems'] } },
  render: ({ title, problems }) => {
    const all = [
      { id: 'story-name', message: 'Enter your name' },
      { id: 'story-email', message: 'Enter your email address' },
      { id: 'story-message', message: 'Enter your message' },
    ];
    const errors = problems === 'none' ? [] : problems === 'one' ? all.slice(0, 1) : all;
    const has = (id: string) => errors.some((error) => error.id === id);
    return (
      <div className="flex max-w-lead flex-col gap-6">
        <ErrorSummary title={title} errors={errors} />
        <FormField id="story-name" label="Name" tone="accent" error={has('story-name')} errorText="Enter your name" />
        <FormField id="story-email" label="Email" tone="accent" error={has('story-email')} errorText="Enter your email address" />
        <FormField id="story-message" label="Message" tone="accent" multiline error={has('story-message')} errorText="Enter your message" />
      </div>
    );
  },
} satisfies Meta<ErrorSummaryProps & { problems: 'none' | 'one' | 'three' }>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
