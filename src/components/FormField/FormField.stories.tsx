import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { FormField } from './FormField';

const meta = {
  title: 'Components/FormField',
  component: FormField,
  argTypes: {
    tone: { control: 'select', options: ['neutral', 'accent'] },
    multiline: { control: 'boolean' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'boolean' },
    errorText: { control: 'text' },
    disabled: { control: 'boolean' },
    disabledReason: { control: 'text' },
  },
  args: {
    label: 'Email',
    tone: 'neutral',
    multiline: false,
    hint: '',
    value: '',
    placeholder: 'name@example.com',
    error: false,
    errorText: 'Enter an email address, for example name@example.com.',
    disabled: false,
    disabledReason: 'Email cannot be changed here.',
  },
  parameters: {
    controls: {
      include: ['tone', 'multiline', 'value', 'placeholder', 'hint', 'error', 'errorText', 'disabled', 'disabledReason'],
    },
  },
  // The control sets the starting text, so the field stays editable; a new key remounts it.
  render: ({ value, ...args }) => <FormField {...args} key={String(value)} defaultValue={value} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
