import type { SVGProps } from "react";

export type BranchMergeOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function BranchMergeOutline18({
  strokeWidth = 1.5,
  ...props
}: BranchMergeOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M2.75,4.75h2.422c.53,0,1.039,.211,1.414,.586l2.414,2.414" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path><line x1="16.25" y1="10.25" x2=".75" y2="10.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></line><polyline points="13.5 7.5 16.25 10.25 13.5 13" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></polyline></svg>
  );
}
