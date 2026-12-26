/// <reference types="vite/client" />
import { fsRouter } from "waku";
import adapter from "waku/adapters/cloudflare";

const worker = adapter(fsRouter(import.meta.glob("./pages/**/*.{tsx,ts}")));

// 静的生成後にcf用のビルドを行うため、WakuによるWrangler設定の生成を省く。
export default { ...worker, buildEnhancers: [] };
