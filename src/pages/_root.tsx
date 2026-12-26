import type { ReactNode } from "react";
export default function Root({ children }: { children: ReactNode }) {
  return (
    <html className="lagoon" lang="ja" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <link href="/favicon.ico" rel="icon" />
        <meta content="Simirall" property="og:site_name" />
        <meta content="website" property="og:type" />
        <meta content="https://simira.partial.cc/ogp.png" property="og:image" />
        <meta content="ja_JP" property="og:locale" />
        <meta content="summary" name="twitter:card" />
        <meta content="@Simirall" name="twitter:site" />
        <script>
          {
            'try{const root=document.documentElement;root.dataset.mode=localStorage.getItem("simira-mode")||"auto";root.toggleAttribute("data-paused",localStorage.getItem("simira-paused")==="yes")}catch{}'
          }
        </script>
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
