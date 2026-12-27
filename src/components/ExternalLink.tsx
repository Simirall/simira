import type { ReactNode } from "react";

export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a className="out" href={href} rel="noopener" target="_blank">
      {children}
      <svg
        aria-hidden="true"
        className="link-arrow"
        fill="none"
        height="1em"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 16 16"
        width="1em"
      >
        <path d="M3 13 13 3M4.5 3H13v8.5" />
      </svg>
    </a>
  );
}
