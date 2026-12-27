import { MoreLink } from "../components/MoreLink";
import { Sky } from "../components/Water";
export default function NotFound() {
  return (
    <>
      <title>ページが見つかりません | しみらー</title>
      <meta content="noindex" name="robots" />
      <div className="sub">
        <h1 className="wrap">404</h1>
        <Sky compact />
      </div>
      <div className="wrap details">
        <p>ページが見つかりませんでした。</p>
        <MoreLink href="/">トップへ戻る</MoreLink>
      </div>
    </>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
