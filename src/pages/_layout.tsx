import "../styles.css";
import type { ReactNode } from "react";
import { Preferences } from "../components/Preferences";
import { Shore } from "../components/Water";
export default function Layout({ children }: { children: ReactNode }) {
  const brand = (
    <a className="brand" href="/#top">
      <svg
        fill="light-dark(#174962,#b1e5e6)"
        height="36"
        viewBox="0 0 48 40"
        width="44"
      >
        <title>トップ</title>
        <path d="M7 21A17 17 0 0 1 41 20C29 14 21 27 7 21Z" />
        <g fill="light-dark(#148b91,#52b9b7)">
          <path d="M4 23C22 32 29 14 44 25C29 22 20 38 4 23Z" />
          <rect height="3.5" rx="1.75" width="13" x="16" y="32" />
        </g>
        <rect height="2.4" rx="1.2" width="5" x="23" y="37" />
      </svg>
    </a>
  );
  return (
    <Preferences brand={brand}>
      <main>{children}</main>
      <footer>
        <div className="bar wrap">
          <a href="/">© Simirall</a>
          <a aria-label="ページ上部へ" href="#top">
            ↑
          </a>
        </div>
        <Shore />
      </footer>
    </Preferences>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
