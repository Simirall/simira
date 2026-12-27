import type { ReactNode } from "react";

export function MoreLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const back = href === "/";
  return (
    <a className="more" href={href}>
      {children}
      <svg
        aria-hidden="true"
        className="link-arrow"
        fill="none"
        height="1em"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 32 16"
        width="2em"
      >
        <path d={back ? "M32 8H2m6-6-6 6 6 6" : "M0 8h30m-6-6 6 6-6 6"} />
      </svg>
    </a>
  );
}
