import type { SVGProps } from "react";

export type Grid2x2Outline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function Grid2x2Outline18({
  strokeWidth = 1.5,
  ...props
}: Grid2x2Outline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><line x1="15.75" y1="9" x2="2.25" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line><line x1="9" y1="15.75" x2="9" y2="2.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line></svg>
  );
}
