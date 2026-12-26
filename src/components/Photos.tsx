"use client";
import { useTheme, useViewer } from "./Preferences";

const curves = {
  sketchbook:
    "M.01 .35 Q.02 .08 .22 .05 C.48 .01 .7 .09 .87 .04 Q.99 .02 .99 .3 L.98 .79 Q.98 .99 .82 .97 C.53 .94 .3 1 .13 .96 Q.01 .94 .01 .75Z",
  memo: "M.005 .54 C.005 .27 .085 .12 .29 .12 S.58 .015 .76 .015 S.992 .17 .992 .37 S.94 .6 .94 .76 S.81 .98 .65 .95 S.39 .995 .24 .995 C.065 .995 .005 .81 .005 .54Z",
  mirai:
    "M.015 .43 C.015 .22 .08 .16 .32 .12 S.61 .005 .78 .005 S.99 .105 .99 .205 S.91 .44 .965 .65 S.89 .99 .66 .99 S.44 .95 .25 .95 C.035 .95 .085 .8 .055 .68 C.025 .56 .015 .54 .015 .43Z",
  sapporo:
    "M.01 .37 C.01 .11 .065 .015 .195 .015 S.4 .12 .59 .055 S.99 .005 .976 .28 S.9 .48 .96 .7 S.92 .97 .74 .94 S.44 .995 .26 .995 C.04 .995 .01 .63 .01 .37Z",
  sketch:
    "M.012 .51 C.012 .24 .08 .155 .33 .115 S.59 .01 .77 .01 S.995 .16 .96 .35 S.995 .59 .995 .76 S.86 .99 .74 .99 S.5 .91 .31 .935 C.08 .965 .012 .78 .012 .51Z",
};

const photos = {
  sketchbook: [
    "sketchbook.avif",
    "紅葉の見える窓と本棚、机に緑のスケッチブックと鉛筆が並ぶホーム画面",
    1862,
    1237,
  ],
  memo: [
    "my-memo.avif",
    "My Memoで記事の要約とリンクを並べたメモ一覧",
    1125,
    834,
  ],
  mirai: [
    "mirai250705.avif",
    "青空の下、日差しを浴びて手すりの前で振り返る浅石みらい",
    354,
    768,
  ],
  night: [
    "mirai250705_2.avif",
    "月夜に手すりの前で振り返る浅石みらい。後ろの坂道を街灯が照らしている",
    354,
    768,
  ],
  sapporo: [
    "mirai260720.avif",
    "青の濃淡で描いた浅石みらいの周りに、さっぽろの駅名標や星が散らばっている",
    1127,
    768,
  ],
  sketch: [
    "mirai260324.avif",
    "深い青を背景に線画で浮かび上がる浅石みらいの顔と光の粒",
    557,
    768,
  ],
} as const;
type PhotoProps = {
  name: keyof typeof curves;
  loading?: "eager" | "lazy";
  fetchPriority?: "high";
};

export function Photo({ name, loading = "lazy", fetchPriority }: PhotoProps) {
  const open = useViewer();
  const dark = useTheme();
  const pending = name === "mirai" && dark === null;
  const [file, alt, width, height] =
    photos[name === "mirai" && dark ? "night" : name];
  const src = `/images/${file}`;
  const id = `curve-${name}`;
  return (
    <button
      aria-haspopup="dialog"
      aria-label={`${alt}を拡大`}
      className="expand"
      disabled={pending}
      onClick={() => open({ src, alt })}
      type="button"
    >
      <img
        alt={pending ? "" : alt}
        className={name === "memo" ? "memo" : undefined}
        decoding="async"
        fetchPriority={fetchPriority}
        height={height}
        id={name === "mirai" ? "mirai" : undefined}
        loading={loading}
        src={pending ? undefined : src}
        style={{
          aspectRatio: pending ? `${width} / ${height}` : undefined,
          clipPath: `url(#${id})`,
        }}
        width={width}
      />
      {pending && (
        <noscript>
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcSet={`/images/${photos.night[0]}`}
            />
            <img
              alt="手すりの前で振り返る浅石みらい"
              height={height}
              src={src}
              style={{ clipPath: `url(#${id})` }}
              width={width}
            />
          </picture>
        </noscript>
      )}
      <svg aria-hidden="true" className="image-curve">
        <defs>
          <clipPath clipPathUnits="objectBoundingBox" id={id}>
            <path d={curves[name]} />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}
