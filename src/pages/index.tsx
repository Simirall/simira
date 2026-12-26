import { ExternalLink } from "../components/ExternalLink";
import { Favorites } from "../components/Favorites";
import { Meta } from "../components/Meta";
import { Motif } from "../components/Motif";
import { Photo } from "../components/Photos";
import { Glints, MemoWaves, MiraiWaves, Sky } from "../components/Water";
export default function HomePage() {
  return (
    <>
      <Meta
        description="しみらー / Simirallの個人サイト"
        path="/"
        title="しみらー / Simirall"
      />
      <section className="hero">
        <h1>
          しみらー<small>Simirall</small>
        </h1>
        <p>SNSとWebとイラスト</p>
        <Sky />
      </section>
      <section className="wrap intro" id="about">
        <h2>
          About
          <Glints />
        </h2>
        <div>
          <p>札幌に住んでいて、普段はSNSをしてます。たまに絵を描きます。</p>
          <p>趣味でも仕事でもWeb開発をしています。</p>
          <h3>好きなもの</h3>
          <Favorites />
        </div>
      </section>
      <section className="works" id="web">
        <div className="wrap">
          <h2>Development</h2>
          <article className="feature">
            <div>
              <h3>My Memo</h3>
              <p>
                あちこちに散らばっていたメモやリンクを一か所にまとめたくて作りました。
              </p>
              <ExternalLink href="https://github.com/Simirall/my-memo">
                GitHubで見る
              </ExternalLink>
            </div>
            <div className="stage">
              <Photo name="memo" />
              <MemoWaves />
            </div>
          </article>
          <a className="more" href="/dev">
            個人開発や開発領域について
          </a>
        </div>
      </section>
      <section className="art" id="illust">
        <div className="wrap artgrid">
          <div className="artintro">
            <h2>Illust</h2>
            <p>オリジナルキャラクターの浅石みらいです。</p>
          </div>
          <div className="pair">
            <Photo name="mirai" />
            <MiraiWaves />
          </div>
          <div className="artnote">
            <p>昼と夜を描きました。昼の明るさと夜の光の対比が好きです。</p>
            <a className="more" href="/illust">
              イラストについて
            </a>
          </div>
        </div>
      </section>
      <section className="wrap links" id="links">
        <h2>Links</h2>
        <div>
          <ExternalLink href="https://misskey.io/@Simirall">
            <Motif name="Misskey" />
            Misskey.io<span>@Simirall</span>
          </ExternalLink>
          <ExternalLink href="https://x.com/Simirall">
            <Motif name="post" />
            Twitter(現X)<span>@Simirall</span>
          </ExternalLink>
          <ExternalLink href="https://github.com/Simirall">
            <Motif name="code" />
            GitHub<span>Simirall</span>
          </ExternalLink>
          <ExternalLink href="https://www.pixiv.net/users/33067555">
            <Motif name="brush" />
            Pixiv<span>しみとらす</span>
          </ExternalLink>
          <ExternalLink href="https://simirall.hatenadiary.com/">
            <Motif name="blog" />
            ブログ<span>捨て置かれた分岐を継ぎ合う</span>
          </ExternalLink>
          <ExternalLink href="https://simirall.booth.pm/">
            <Motif name="shop" />
            BOOTH<span>浅石みらいのグッズが買えるぞ！</span>
          </ExternalLink>
          <ExternalLink href="https://www.amazon.jp/hz/wishlist/ls/2DR7SDKE3YX2S">
            <Motif name="gift" />
            ほしいものリスト<span>諸説あり</span>
          </ExternalLink>
          <ExternalLink href="https://www.amazon.jp/hz/wishlist/ls/1XY3PGI9T0YSZ">
            <Motif name="crown" />
            えらいものリスト<span>おすすめコンテンツ</span>
          </ExternalLink>
        </div>
      </section>
    </>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
