import { ExternalLink } from "../../components/ExternalLink";
import { Meta } from "../../components/Meta";
import { MoreLink } from "../../components/MoreLink";
import { Photo } from "../../components/Photos";
import { Glints, Sky } from "../../components/Water";

function AppPreview({ name }: { name: "memo" | "sketchbook" }) {
  return (
    <div className="stage">
      <svg
        aria-hidden="true"
        className="app-ripples"
        preserveAspectRatio="none"
        viewBox="0 0 640 320"
      >
        <defs>
          <mask id={`ripples-${name}`}>
            <rect fill="white" height="178" width="640" />
            <g fill="none" strokeLinecap="round">
              <path
                d="M60 174h49m53 7h63m202-6h33m61-4h52"
                stroke="black"
                strokeWidth="6"
              />
              <g stroke="white">
                <path
                  d="M20 181h84m14 0h105m17 0h96m18 0h136m12 0h109"
                  strokeWidth="12"
                />
                <path
                  d="M46 193h34m28 0h63m20 0h95m24 0h103m27 0h66m22 0h54"
                  data-phase="2"
                  strokeWidth="9"
                />
                <path
                  d="M70 205h47m36 0h37m27 0h52m70 0h64m64 0h44m29 0h22"
                  data-phase="5"
                  strokeWidth="7"
                />
                <path
                  d="M95 217h34m56 0h24m219 0h41m35 0h29M143 228h16m310 0h22"
                  data-phase="8"
                  strokeWidth="5"
                />
              </g>
            </g>
          </mask>
        </defs>
        <g mask={`url(#ripples-${name})`}>
          <path
            d="M0 94C128 0 212 123 350 78S534 8 640 56V320H0Z"
            fill="var(--aqua)"
            opacity=".32"
          />
          <path
            d="M0 92C108 184 221 28 340 97S534 153 640 82V320H0Z"
            fill="var(--cyan)"
            opacity=".36"
          />
        </g>
        <g
          fill="none"
          opacity=".65"
          stroke="var(--accent)"
          strokeLinecap="round"
          strokeWidth="5"
        >
          <path d="M40 146h44m12 0h9m-42 13h26M557 84h37m-16 12h32" />
        </g>
      </svg>
      <Photo loading={name === "memo" ? "eager" : "lazy"} name={name} />
    </div>
  );
}

export default function DevPage() {
  return (
    <>
      <Meta
        description="My MemoとSketchの紹介、趣味や仕事での開発歴。"
        path="/dev"
        title="Development | しみらー"
      />
      <div className="sub">
        <h1 className="wrap">Development</h1>
        <Sky compact />
      </div>
      <div className="wrap details">
        <section>
          <h2>
            個人開発
            <Glints />
          </h2>
          <article className="feature">
            <div>
              <h3>My Memo</h3>
              <p>
                スマホからでもPCからでも、全部をメモするための自分用メモ帳。
              </p>
              <ExternalLink href="https://github.com/Simirall/my-memo">
                GitHubで見る
              </ExternalLink>
            </div>
            <AppPreview name="memo" />
          </article>
          <article className="feature">
            <div>
              <h3>
                Sketch <small>制作中</small>
              </h3>
              <p>ブラウザの中に本棚と机を用意しました。</p>
              <p>スケッチブックと向き合う作業場です。</p>
            </div>
            <AppPreview name="sketchbook" />
          </article>
        </section>
        <section>
          <h2>
            コンテスト
            <Glints />
          </h2>
          <ExternalLink href="https://web-speed-hackathon-scoring-board-2026.fly.dev/?githubIds=Simirall">
            Web Speed Hackathon 2026　18位
          </ExternalLink>
        </section>
        <section>
          <h2>
            開発領域
            <Glints />
          </h2>
          <p>
            2018年に趣味でWeb開発を始め、2022年からは業務として行っています。
          </p>
          <p>フロントエンドが得意ですが、いろいろやります。</p>
          <div className="history">
            <div>
              <h3>得意領域</h3>
              <ul>
                <li>モダンなフロントエンド開発</li>
                <li>サーバーレス・エッジランタイムでの開発</li>
                <li>静的解析・CI/CD・テスト自動化などの開発基盤構築</li>
              </ul>
            </div>
            <div>
              <h3>現在の担当領域</h3>
              <ul>
                <li>フロントエンド</li>
                <li>バックエンド</li>
                <li>React Nativeによるクロスプラットフォーム</li>
                <li>
                  プロジェクトリーダー（PL）としてのヒアリング、機能提案、仕様検討、etc
                </li>
              </ul>
            </div>
          </div>
        </section>
        <MoreLink href="/">トップへ戻る</MoreLink>
      </div>
    </>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
