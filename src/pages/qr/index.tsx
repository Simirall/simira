import { Meta } from "../../components/Meta";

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
        <a className="more" href="/">
          トップへ
        </a>
      </div>
    </>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
