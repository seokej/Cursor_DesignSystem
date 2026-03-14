import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "UI/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Chip는 입력, 속성, 액션을 나타내는 컴팩트한 요소입니다. Material UI Chip 스펙을 따릅니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["filled", "outlined"],
      description: "스타일 변형",
    },
    color: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "error",
        "warning",
        "info",
        "success",
      ],
      description: "테마 색상",
    },
    size: {
      control: "radio",
      options: ["medium", "small"],
      description: "크기",
    },
    label: {
      control: "text",
      description: "Chip 텍스트",
    },
    disabled: {
      control: "boolean",
      description: "비활성화",
    },
    onDelete: {
      action: "deleted",
      description: "삭제 버튼 클릭 시",
    },
    onClick: {
      action: "clicked",
      description: "클릭 시",
    },
  },
  args: {
    onDelete: undefined,
    onClick: undefined,
  },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

/** 기본 Filled Chip */
export const Default: Story = {
  args: {
    label: "Chip",
    variant: "filled",
    color: "default",
  },
};

/** Outlined Chip */
export const Outlined: Story = {
  args: {
    label: "Outlined",
    variant: "outlined",
    color: "default",
  },
};

/** Primary 색상 */
export const Primary: Story = {
  args: {
    label: "Primary",
    variant: "filled",
    color: "primary",
  },
};

/** Secondary 색상 */
export const Secondary: Story = {
  args: {
    label: "Secondary",
    variant: "filled",
    color: "secondary",
  },
};

/** Error 색상 */
export const Error: Story = {
  args: {
    label: "Error",
    variant: "filled",
    color: "error",
  },
};

/** Warning 색상 */
export const Warning: Story = {
  args: {
    label: "Warning",
    variant: "filled",
    color: "warning",
  },
};

/** Info 색상 */
export const Info: Story = {
  args: {
    label: "Info",
    variant: "filled",
    color: "info",
  },
};

/** Success 색상 */
export const Success: Story = {
  args: {
    label: "Success",
    variant: "filled",
    color: "success",
  },
};

/** Small 크기 */
export const Small: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "filled",
    color: "primary",
  },
};

/** 클릭 가능 */
export const Clickable: Story = {
  args: {
    label: "Clickable",
    variant: "filled",
    color: "primary",
    onClick: fn(),
  },
};

/** 삭제 가능 */
export const Deletable: Story = {
  args: {
    label: "Deletable",
    variant: "filled",
    color: "primary",
    onDelete: fn(),
  },
};

/** 클릭 및 삭제 가능 */
export const ClickableAndDeletable: Story = {
  args: {
    label: "Clickable Deletable",
    variant: "filled",
    color: "primary",
    onClick: fn(),
    onDelete: fn(),
  },
};

/** 링크 Chip */
export const ClickableLink: Story = {
  args: {
    label: "Clickable Link",
    variant: "outlined",
    color: "primary",
    href: "https://mui.com",
    target: "_blank",
  },
};

/** 아이콘 Chip */
export const WithIcon: Story = {
  args: {
    label: "With Icon",
    variant: "filled",
    color: "primary",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
};

/** 아바타 Chip */
export const WithAvatar: Story = {
  args: {
    label: "Avatar",
    variant: "filled",
    color: "primary",
    avatar: (
      <span className="flex size-6 items-center justify-center rounded-full bg-white/30 text-xs font-medium">
        M
      </span>
    ),
  },
};

/** 비활성화 */
export const Disabled: Story = {
  args: {
    label: "Disabled",
    variant: "filled",
    color: "primary",
    disabled: true,
  },
};

/** 색상별 전체 보기 */
export const AllColors: Story = {
  args: { label: "Chip" },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Chip label="Default" color="default" />
      <Chip label="Primary" color="primary" />
      <Chip label="Secondary" color="secondary" />
      <Chip label="Error" color="error" />
      <Chip label="Warning" color="warning" />
      <Chip label="Info" color="info" />
      <Chip label="Success" color="success" />
    </div>
  ),
};

/** Filled vs Outlined */
export const Variants: Story = {
  args: { label: "Chip" },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Chip label="Filled" variant="filled" color="primary" />
      <Chip label="Outlined" variant="outlined" color="primary" />
    </div>
  ),
};
