import { SVGProps } from "react";

export default function CircleBangIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="19"
      height="18"
      viewBox="0 0 19 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        x="1.1"
        y="0.6"
        width="16.8"
        height="16.8"
        rx="8.4"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M9.5 10V5.5M9.5 12.5H9.51"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
