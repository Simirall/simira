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
    </a>
  );
}
