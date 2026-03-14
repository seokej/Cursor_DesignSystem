import { type ComponentPropsWithoutRef, forwardRef } from "react";

export type ChipVariant = "filled" | "outlined";
export type ChipColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success";
export type ChipSize = "medium" | "small";

export interface ChipProps extends ComponentPropsWithoutRef<"div"> {
  /** Chip 텍스트 */
  label: string;
  /** 스타일 변형 */
  variant?: ChipVariant;
  /** 테마 색상 */
  color?: ChipColor;
  /** 크기 */
  size?: ChipSize;
  /** 삭제 가능 여부 */
  onDelete?: () => void;
  /** 클릭 가능 여부 */
  onClick?: () => void;
  /** 비활성화 */
  disabled?: boolean;
  /** 앞쪽 아이콘 */
  icon?: React.ReactNode;
  /** 앞쪽 아바타 */
  avatar?: React.ReactNode;
  /** 링크로 사용 시 href */
  href?: string;
  /** 링크 target (href 사용 시) */
  target?: React.AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  /** 링크 rel (href 사용 시) */
  rel?: string;
  /** 커스텀 삭제 아이콘 */
  deleteIcon?: React.ReactNode;
}

const colorClasses: Record<ChipColor, Record<ChipVariant, string>> = {
  default: {
    filled: "bg-grey-200 text-grey-800 hover:bg-grey-300",
    outlined:
      "bg-transparent border border-grey-400 text-grey-800 hover:bg-grey-100",
  },
  primary: {
    filled: "bg-primary-main text-primary-contrast hover:bg-primary-dark",
    outlined:
      "bg-transparent border border-primary-main text-primary-main hover:bg-primary-main/8",
  },
  secondary: {
    filled: "bg-secondary-main text-secondary-contrast hover:bg-secondary-dark",
    outlined:
      "bg-transparent border border-secondary-main text-secondary-main hover:bg-secondary-main/8",
  },
  error: {
    filled: "bg-error-main text-error-contrast hover:bg-error-dark",
    outlined:
      "bg-transparent border border-error-main text-error-main hover:bg-error-main/8",
  },
  warning: {
    filled: "bg-warning-main text-warning-contrast hover:bg-warning-dark",
    outlined:
      "bg-transparent border border-warning-main text-warning-main hover:bg-warning-main/8",
  },
  info: {
    filled: "bg-info-main text-info-contrast hover:bg-info-dark",
    outlined:
      "bg-transparent border border-info-main text-info-main hover:bg-info-main/8",
  },
  success: {
    filled: "bg-success-main text-success-contrast hover:bg-success-dark",
    outlined:
      "bg-transparent border border-success-main text-success-main hover:bg-success-main/8",
  },
};

const sizeClasses = {
  medium: "h-8 px-4 gap-1.5 text-sm",
  small: "h-6 px-3 gap-1 text-xs",
};

const iconSizeClasses = {
  medium: "size-4",
  small: "size-3",
};

const Chip = forwardRef<HTMLDivElement, ChipProps>(function Chip(
  {
    label,
    variant = "filled",
    color = "default",
    size = "medium",
    onDelete,
    onClick,
    disabled = false,
    icon,
    avatar,
    href,
    target,
    rel,
    deleteIcon,
    className = "",
    ...rest
  },
  ref,
) {
  const isClickable = Boolean(onClick || href);
  const isDeletable = Boolean(onDelete);

  const baseClasses = [
    "inline-flex items-center rounded-full font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-main focus-visible:ring-offset-2",
    sizeClasses[size],
    colorClasses[color][variant],
    disabled && "opacity-50 pointer-events-none cursor-not-allowed",
    isClickable && !disabled && "cursor-pointer",
  ]
    .filter(Boolean)
    .join(" ");

  const DefaultDeleteIcon = (
    <svg
      className={iconSizeClasses[size]}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );

  const content = (
    <>
      {(icon || avatar) && (
        <span className="inline-flex shrink-0 [&>svg]:size-full">
          {avatar ?? icon}
        </span>
      )}
      <span className="typo-chip-label">{label}</span>
      {(onDelete || deleteIcon) && !disabled && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.();
          }}
          className="inline-flex shrink-0 rounded-full p-0.5 hover:bg-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset"
          aria-label="삭제"
        >
          {deleteIcon ?? DefaultDeleteIcon}
        </button>
      )}
    </>
  );

  const combinedClassName = `${baseClasses} ${className}`.trim();

  if (href && !disabled) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        className={combinedClassName}
        {...(rest as ComponentPropsWithoutRef<"a">)}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      ref={ref}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable && !disabled ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isDeletable && (e.key === "Backspace" || e.key === "Delete")) {
          e.preventDefault();
          onDelete?.();
        }
        if (e.key === "Escape") {
          (e.target as HTMLElement).blur();
        }
      }}
      className={combinedClassName}
      {...rest}
    >
      {content}
    </div>
  );
});

export { Chip };
