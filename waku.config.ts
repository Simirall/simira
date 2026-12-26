import { defineConfig } from "waku/config";

export default defineConfig({
  vite: {
    server: {
      port: 5667,
      host: "localhost",
    },
    // 公開用に選んだファイルだけを配信する。
    publicDir: "static",
    environments: {
      rsc: {
        resolve: {
          // Waku の RSC 変換を適用するため、Node.js がこの依存を直接読み込まないようにする。
          noExternal: ["react-server-dom-webpack"],
        },
      },
    },
  },
});
