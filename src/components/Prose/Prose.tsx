import classNames from "classnames/bind";
import styles from "./Prose.module.css";

const cx = classNames.bind(styles);

export type ProseTextSize = "sm" | "base" | "lg" | "xl" | "2xl";
export type ProseBreakpoint = "sm" | "md" | "lg" | "xl" | "2xl";
export type ProseResponsiveSize = `${ProseBreakpoint}:${ProseTextSize}`;
export type ProseSizeToken = ProseTextSize | ProseResponsiveSize;

export function formatProseSize(
  size: ProseTextSize,
  responsiveSizes?: ProseResponsiveSize[],
): string {
  if (responsiveSizes?.length) {
    return [size, ...responsiveSizes].join(" ");
  }

  return size;
}

export const Prose = ({
  children,
  className,
  appearance = "dark",
  size,
  responsiveSizes,
  width = "full",
}: {
  children: React.ReactNode;
  className?: string;
  appearance?: "light" | "dark";
  size: ProseTextSize;
  responsiveSizes?: ProseResponsiveSize[];
  width?: "full" | "optimal";
}) => {
  return (
    <div
      className={cx("prose-wrap")}
      data-size={formatProseSize(size, responsiveSizes)}
    >
      <div
        className={cx("prose", className)}
        data-appearance={appearance}
        data-width={width}
      >
        {children}
      </div>
    </div>
  );
};
