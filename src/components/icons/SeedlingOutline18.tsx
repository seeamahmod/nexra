import type { SVGProps } from "react";

export type SeedlingOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function SeedlingOutline18({
  strokeWidth = 1.5,
  ...props
}: SeedlingOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="m9,8.25h-1.25c-2.761,0-5-2.239-5-5h0v-.5h2.25c2.209,0,4,1.791,4,4v1.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><line x1="9" y1="15.25" x2="9" y2="10" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line><path d="m11.999,9.935c1.8984-.7091,3.251-2.5397,3.251-4.685h0v-.5h-2.25c-2.209,0-4,1.791-4,4v1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path></svg>
  );
}
