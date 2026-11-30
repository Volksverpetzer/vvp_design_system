import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@volksverpetzer/ui-web";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Button",
    color: "primary",
    variant: "solid",
    size: "md",
    disabled: false,
  },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "accent", "neutral"],
    },
    variant: {
      control: "select",
      options: ["solid", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const Accent: Story = {
  args: { color: "accent", children: "Jetzt spenden" },
};

export const Neutral: Story = {
  args: { color: "neutral" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** Every color in both shapes: solid on top, outline below. */
export const AllColorsAndVariants: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      {(["solid", "outline"] as const).map((variant) => (
        <div
          key={variant}
          style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
        >
          {(["primary", "accent", "neutral"] as const).map((color) => (
            <Button key={color} {...args} color={color} variant={variant}>
              {color} {variant}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};
