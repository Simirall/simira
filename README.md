# しみらー / Simirall

プロフィール、個人開発のアプリ、イラストを紹介するサイトです。
Waku で `src/pages/` の各ページを静的に生成し、Cloudflare Workers で配信します。

## ローカルで開発する

Node.js と pnpm のバージョンは `mise.toml` で指定しています。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

起動後、[http://localhost:5667](http://localhost:5667) を開きます。

## ページや画像を更新する

- トップページのプロフィールとリンク集は `src/pages/index.tsx` にあります。
- イラストやアプリの画面を追加するときは、AVIF に変換して `static/images/` に置き、`src/components/Photos.tsx` に画像の寸法と日本語の代替テキストを設定します。

## アニメーションを調整する

- 波の形と反射光のマスクは `src/components/Water.tsx` で定義します。
- 表示時やスクロール時の動きは `src/styles/motion.css` で調整します。
- 画面内の SVG のループ再生は `src/components/motion.ts` で制御します。

## 型チェックとビルド

```sh
pnpm exec waku router typegen
pnpm cf-typegen
pnpm typecheck
pnpm build
pnpm start
```

Worker の設定は `cloudflare.config.ts` にあります。バインディングを変更したら、`pnpm cf-typegen` で `.cloudflare/types/` の型定義を更新します。

`pnpm build` では、まず Waku が `dist/server` と `dist/public` を生成します。続いて Cloudflare Vite プラグインが両方を `.cloudflare/output/v1` にまとめます。`pnpm start` でビルド結果をローカルで確認できます。

## デプロイ

ビルド後、次のコマンドで本番環境に変更を加えずにデプロイ内容を確認できます。

```sh
pnpm exec cf deploy --prebuilt --no-provision --dry-run
```

本番に公開するには `pnpm deploy` を実行します。サイトを再ビルドし、Cloudflare CLI でデプロイします。
