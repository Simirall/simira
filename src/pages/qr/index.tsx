import { Meta } from "../../components/Meta";
import { MoreLink } from "../../components/MoreLink";

export default function QRPage() {
  return (
    <>
      <Meta
        description="しみらーのプロフィールを開くQRコード。"
        path="/qr"
        title="QRコード | しみらー"
      />
      <div className="qr">
        <h1>しみらー / Simirall</h1>
        <img
          alt="しみらーのプロフィールのQRコード"
          height="200"
          src="/images/qr.avif"
          width="200"
        />
        <MoreLink href="/">トップへ</MoreLink>
      </div>
    </>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
