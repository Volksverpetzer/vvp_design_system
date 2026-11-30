import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "@volksverpetzer/ui-web";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    color: "neutral",
    children: "Dein Kurzlink ist bereit.",
  },
  argTypes: {
    color: {
      control: "select",
      options: ["neutral", "error"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Neutral: Story = {};

export const Error: Story = {
  args: { color: "error", children: "Diese URL ist ungültig." },
};
