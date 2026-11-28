import type { SVGProps } from "react";

// TikTok brand icon (Lucide has no brand icons). Simple, monochrome-friendly.
export function TikTokIcon({ size = 20, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 4v3a8.4 8.4 0 0 1-3.5-1v6.5a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.6 2.3V3h3z" />
    </svg>
  );
}
