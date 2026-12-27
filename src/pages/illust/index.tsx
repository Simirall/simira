import { ExternalLink } from "../../components/ExternalLink";
import { Meta } from "../../components/Meta";
import { MoreLink } from "../../components/MoreLink";
import { Photo } from "../../components/Photos";
import { GalleryWaves, Sky } from "../../components/Water";
export default function IllustPage() {
  return (
    <>
      <Meta
        description="オリジナルキャラクター、浅石みらいのイラスト。札幌の絵と青い線画。"
        path="/illust"
        title="Illust | しみらー"
      />
      <div className="sub">
        <h1 className="wrap">Illust</h1>
        <Sky compact />
      </div>
      <div className="gallery wrap">
        <p>一次創作「浅石みらい」や二次創作のイラストを描きます。</p>
        <Photo fetchPriority="high" loading="eager" name="sapporo" />
        <Photo loading="eager" name="sketch" />
        <GalleryWaves />
        <div className="gallerylinks">
          <MoreLink href="/">トップへ戻る</MoreLink>
          <ExternalLink href="https://www.pixiv.net/users/33067555">
            Pixiv
          </ExternalLink>
          <ExternalLink href="https://simirall.booth.pm/">BOOTH</ExternalLink>
        </div>
      </div>
    </>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
