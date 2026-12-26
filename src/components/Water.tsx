import type { CSSProperties } from "react";

function Star({ transform, index }: { transform: string; index: number }) {
  return (
    <g transform={transform}>
      <path
        className="shine burst"
        d="M0 -50 Q4 -4 40 0 Q4 4 0 50 Q-4 4 -40 0 Q-4 -4 0 -50Z"
        fill="var(--shine)"
        style={{ "--i": index } as CSSProperties}
      />
    </g>
  );
}

export function Sky({ compact = false }: { compact?: boolean }) {
  const water = compact
    ? [
        "M-5 201C290 270 455 135 684 152S1008 117 1205 64",
        "M-5 231C392 294 515 112 781 170S1050 100 1205 125",
        "M-5 249C210 161 495 282 756 204S1043 195 1205 155",
        "M-5 206C246 172 399 304 698 233S970 149 1205 205",
        "M-5 271C365 320 476 189 810 248S1081 184 1205 193",
        "M-5 284C230 225 555 298 835 267S1073 214 1205 256",
      ]
    : [
        "M-5 261C261 392 523 218 792 237S1057 189 1205 149",
        "M-5 331C318 392 400 218 622 254S912 288 1205 213",
        "M-5 356C234 266 413 477 735 328S1021 294 1205 232",
        "M-5 426C220 242 427 380 663 365S1015 402 1205 270",
        // 反転した制御点が右端を越えないように、長い曲線を分割する。
        "M-5 413C128 482 252 454 390 418S698 339 862 369S1102 348 1205 339",
        "M-5 470C132 418 261 431 399 447S695 481 857 445S1102 401 1205 408",
      ];

  const offset = compact ? "translate(323 6) scale(.62)" : undefined;
  const fills = [
    "var(--aqua)",
    "url(#title-surf)",
    "var(--cyan)",
    "var(--blue)",
    "url(#title-deep)",
    "var(--abyss)",
  ];
  return (
    <div aria-hidden="true" className="canvas">
      <svg
        aria-hidden="true"
        viewBox={compact ? "0 0 1200 300" : "0 0 1200 500"}
      >
        <defs>
          <linearGradient id="title-sun" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffec" />
            <stop offset="0.5" stopColor="#ffe1aa" />
            <stop offset="1" stopColor="var(--glow)" />
          </linearGradient>
          <linearGradient id="title-deep">
            <stop offset="0" stopColor="#163e5d" />
            <stop offset="0.5" stopColor="#167081" />
            <stop offset="1" stopColor="#194563" />
          </linearGradient>
          <linearGradient id="title-surf">
            <stop offset="0" stopColor="#387d91" />
            <stop offset="0.5" stopColor="#92ddc8" />
            <stop offset="1" stopColor="#3b8ca3" />
          </linearGradient>
        </defs>
        <g transform={offset}>
          <g className="rise-disk">
            <circle
              cx="842"
              cy="216"
              fill="var(--glow)"
              opacity=".11"
              r="194"
            />
            <circle
              cx="842"
              cy="216"
              fill="var(--glow)"
              opacity=".14"
              r="164"
            />
            <circle cx="842" cy="216" fill="url(#title-sun)" r="132" />
          </g>
        </g>
        {water.map((d, i) => (
          <path
            className="layer wave"
            d={`${d}V510H-5Z`}
            fill={fills[i]}
            key={d}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
        <g transform={offset}>
          <g className="lit-water">
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="7"
              opacity="1"
              rx="4"
              style={{ "--depth": 0 } as CSSProperties}
              width="121"
              x="796"
              y="265"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="7"
              opacity="0.945"
              rx="4"
              style={{ "--depth": 14 } as CSSProperties}
              width="66"
              x="764"
              y="279"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="7"
              opacity="0.89"
              rx="4"
              style={{ "--depth": 14 } as CSSProperties}
              width="52"
              x="839"
              y="279"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="7"
              opacity="0.835"
              rx="4"
              style={{ "--depth": 29 } as CSSProperties}
              width="82"
              x="798"
              y="294"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="7"
              opacity="0.78"
              rx="4"
              style={{ "--depth": 44 } as CSSProperties}
              width="91"
              x="846"
              y="309"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="5"
              opacity="0.725"
              rx="4"
              style={{ "--depth": 58 } as CSSProperties}
              width="35"
              x="818"
              y="323"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="5"
              opacity="0.6699999999999999"
              rx="4"
              style={{ "--depth": 72 } as CSSProperties}
              width="54"
              x="782"
              y="337"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="5"
              opacity="0.615"
              rx="4"
              style={{ "--depth": 89 } as CSSProperties}
              width="27"
              x="862"
              y="354"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="5"
              opacity="0.56"
              rx="4"
              style={{ "--depth": 110 } as CSSProperties}
              width="26"
              x="817"
              y="375"
            />
            <rect
              className="shine glimmer"
              fill="var(--shine)"
              height="5"
              opacity="0.505"
              rx="4"
              style={{ "--depth": 133 } as CSSProperties}
              width="18"
              x="774"
              y="398"
            />
          </g>
          <Star index={1} transform="translate(638 147) scale(0.3)" />
          <Star index={3} transform="translate(1051 92) scale(0.47)" />
          <Star index={5} transform="translate(1084 121) scale(0.16)" />
          <Star index={3} transform="translate(749 311) scale(0.36)" />
          <Star index={7} transform="translate(941 353) scale(0.26)" />
        </g>
      </svg>
    </div>
  );
}
function Reflections({
  id,
  start,
  bottom,
}: {
  id: string;
  start: number;
  bottom: number;
}) {
  let seed = bottom;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const left = id === "web" ? -390 : -1600;
  const right = id === "art" ? 280 : 1660;
  const pitch = 12;
  const rows = Math.floor((bottom - start - pitch) / pitch);
  // アニメーション中に描画済みのパスを差し替えずに済むよう、ビルド時に反射光をまとめる。
  const groups = new Map<
    string,
    { width: number; phase: number | undefined; gap: boolean; d: string }
  >();
  function stroke(
    x: number,
    y: number,
    end: number,
    width: number,
    gap = false,
  ) {
    // マスクを塗りつぶす部分は常に不透明に保つ。
    const phase =
      width === 18
        ? undefined
        : Math.floor(
            ((Math.abs(Math.sin(x * 12.7 + y * 3.7)) * 7531) % 1) * 12,
          );
    const key = `${width}/${phase}/${gap}`;
    const group = groups.get(key) ?? { width, phase, gap, d: "" };
    group.d += `M${x} ${y}H${end}`;
    groups.set(key, group);
  }
  for (let row = 0; row < rows; row++) {
    const y = start + row * pitch;
    let x = left;
    while (x < right) {
      // 水面の位置に応じて、反射光が薄くなる境界の高さと傾きを変える。
      const depth =
        0.78 + 0.16 * Math.sin(x / 97 + 1) + 0.08 * Math.sin(x / 39);
      const t = row / (rows * depth);
      const length = Math.round(32 + random() * 62);
      if (t < 1 && (t < 0.58 || random() > (t - 0.58) * 1.65)) {
        const thin = Math.max(0, (t - 0.36) / 0.64);
        const width = t < 0.48 ? 18 : Math.round(12 - thin * 6);
        const end = x + Math.round(length * (1 - thin * 0.55));
        stroke(x, y, end, width);
      }
      x += length + (t < 0.48 ? 0 : Math.round(t * t * 38 * random()));
    }
  }

  for (let x = left + 35; x < right; x += 95 + Math.round(random() * 118)) {
    const y = start + Math.round(random() * 39);
    stroke(x, y, x + 20 + Math.round(random() * 44), 7, true);
    if (random() > 0.42) {
      const next = x + Math.round(random() * 72) - 23;
      stroke(next, y + 15, next + 14 + Math.round(random() * 24), 7, true);
    }
  }
  return (
    <>
      <rect fill="white" height={start + 105} width="3300" x="-1600" y="-100" />
      <g fill="none" strokeLinecap="round">
        {Array.from(groups, ([key, { width, phase, gap, d }]) => (
          <path
            d={d}
            data-phase={phase}
            key={key}
            stroke={gap ? "black" : "white"}
            strokeWidth={width}
          />
        ))}
      </g>
    </>
  );
}

export function Glints() {
  return (
    <svg aria-hidden="true" className="ornament mark" viewBox="0 0 160 88">
      <rect fill="var(--aqua)" height="8" rx="4" width="78" x="0" y="17" />
      <rect fill="var(--cyan)" height="8" rx="4" width="27" x="89" y="17" />
      <rect
        fill="var(--accent)"
        height="8"
        opacity=".66"
        rx="4"
        width="102"
        x="45"
        y="35"
      />
      <rect fill="var(--cyan)" height="7" rx="4" width="35" x="25" y="53" />
      <rect fill="var(--aqua)" height="7" rx="4" width="14" x="71" y="53" />
    </svg>
  );
}
export function MemoWaves() {
  return (
    <svg aria-hidden="true" className="ornament frame" viewBox="0 0 720 500">
      <defs>
        <clipPath id="web-bounds">
          <rect height="608" width="3300" x="-1600" y="-100" />
        </clipPath>
        <mask
          height="1000"
          id="web-fade"
          maskUnits="userSpaceOnUse"
          width="3500"
          x="-1700"
          y="-200"
        >
          <Reflections bottom={508} id="web" start={265} />
        </mask>
      </defs>
      <g
        className="surface-layers"
        clipPath="url(#web-bounds)"
        mask="url(#web-fade)"
      >
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="web-far"
            x1="-64"
            x2="140"
          >
            <stop offset="0" stopColor="var(--swell-far)" />
            <stop offset="1" stopColor="var(--swell-far)" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="web-tide"
            x1="-54"
            x2="1080"
          >
            <stop offset="0" stopColor="var(--swell-light)" />
            <stop offset="0.3333333333333333" stopColor="var(--swell-light)" />
            <stop offset="0.6666666666666666" stopColor="var(--swell-light)" />
            <stop offset="1" stopColor="var(--swell-mid)" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="web-current"
            x1="-62"
            x2="940"
          >
            <stop offset="0" stopColor="var(--swell-mid)" />
            <stop offset="0.5" stopColor="var(--swell-mid)" />
            <stop offset="1" stopColor="var(--swell-deep)" />
          </linearGradient>
        </defs>
        <path
          className="breaker far"
          d="M-390 311C-72 291 78 44 356 20C484 9 539 91 677 67C841 39 879 -76 1092 -14S1410 107 1660 54V590H-390Z"
          fill="url(#web-far)"
        />
        <path
          className="breaker middle"
          d="M-260 257C-31 349 94 137 293 156C497 175 520 268 768 125C944 24 1007 163 1206 91S1497 25 1660 104V590H-260Z"
          fill="url(#web-tide)"
        />
        <path
          className="breaker near"
          d="M-340 348C-81 180 21 401 225 361C427 321 417 235 640 262C845 287 923 138 1197 193S1454 296 1660 198V590H-340Z"
          fill="url(#web-current)"
        />
        <g className="breaker middle" fill="var(--shine)" opacity=".55">
          <rect height="8" rx="4" width="77" x="729" y="188" />
          <rect height="7" rx="4" width="56" x="696" y="204" />
          <rect height="7" rx="4" width="22" x="764" y="204" />
          <rect height="6" rx="3" width="28" x="719" y="219" />
        </g>
      </g>
    </svg>
  );
}
export function MiraiWaves() {
  return (
    <svg aria-hidden="true" className="ornament portrait" viewBox="0 0 560 470">
      <defs>
        <clipPath id="art-bounds">
          <path d="M-1600 -100H120C120 120 280 125 280 265S145 420 145 515H-1600Z" />
        </clipPath>
        <mask
          height="1000"
          id="art-fade"
          maskUnits="userSpaceOnUse"
          width="3500"
          x="-1700"
          y="-200"
        >
          <Reflections bottom={515} id="art" start={300} />
        </mask>
      </defs>
      <g
        className="surface-layers"
        clipPath="url(#art-bounds)"
        mask="url(#art-fade)"
      >
        <defs>
          <linearGradient id="sky-light" x2="0" y2="1">
            <stop offset="0" stopColor="#498bae" />
            <stop offset="0.5" stopColor="#99dbd9" />
            <stop offset="1" stopColor="#ffdfa1" />
          </linearGradient>
          <linearGradient id="sky-dark" x2="0" y2="1">
            <stop offset="0" stopColor="#141f49" />
            <stop offset="0.5" stopColor="#264e79" />
            <stop offset="1" stopColor="#329396" />
          </linearGradient>
        </defs>
        <defs>
          <path
            d="M-1600 117C-1230 47 -1010 231 -794 97S-534 8 -343 56C-122 111 -102 32 64 111Q183 170 280 117V515H-1600Z"
            id="coast"
          />
        </defs>
        <g className="breaker far">
          <use fill="url(#sky-light)" href="#coast" />
          <g className="night">
            <use fill="url(#sky-dark)" href="#coast" />
            <path
              d="M91 164a29 29 0 1 0 34 42a32 32 0 0 1-34-42"
              fill="#fff2cb"
            />
          </g>
          <g className="day" fill="#fff6d8">
            <circle cx="91" cy="190" r="26" />
            <rect height="12" rx="6" width="130" x="-95" y="209" />
            <rect height="9" rx="5" width="92" x="-15" y="230" />
          </g>
        </g>
        <path
          className="breaker middle"
          d="M-1600 175C-1180 307 -894 8 -568 119C-375 185 -350 279 -102 251S149 311 280 270V515H-1600Z"
          fill="var(--aqua)"
          opacity=".68"
        />
        <path
          className="breaker near"
          d="M-1600 221C-1068 81 -901 396 -579 267S-271 198 -94 304S124 300 280 317V515H-1600Z"
          fill="var(--cyan)"
          opacity=".88"
        />
        <g className="sparkles">
          <Star index={1} transform="translate(-324 128) scale(0.39)" />
          <Star index={2} transform="translate(-278 151) scale(0.15)" />
          <Star index={3} transform="translate(18 274) scale(0.3)" />
        </g>
      </g>
    </svg>
  );
}
export function GalleryWaves() {
  return (
    <svg aria-hidden="true" className="ornament portrait" viewBox="0 0 560 470">
      <defs>
        <mask
          height="1000"
          id="gallery-fade"
          maskUnits="userSpaceOnUse"
          width="3500"
          x="-1700"
          y="-200"
        >
          <Reflections bottom={488} id="gallery" start={293} />
        </mask>
      </defs>
      <g className="surface-layers" mask="url(#gallery-fade)">
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="gallery-inlet"
            x1="-530"
            x2="780"
          >
            <stop offset="0" stopColor="var(--aqua)" />
            <stop offset="0.5" stopColor="var(--cyan)" />
            <stop offset="1" stopColor="var(--blue)" />
          </linearGradient>
        </defs>
        <path
          className="breaker far"
          d="M-1600 234C-1170 301 -705 22 -420 121S-79 218 121 176S441 308 738 246S1100 69 1510 145V488H-1600Z"
          fill="var(--aqua)"
        />
        <path
          className="breaker near"
          d="M-1600 176C-952 50 -802 289 -523 244S-177 137 102 252S480 382 763 238S1100 260 1510 215V488H-1600Z"
          fill="url(#gallery-inlet)"
        />
      </g>
    </svg>
  );
}
export function Shore() {
  return (
    <svg aria-hidden="true" className="ornament ending" viewBox="0 0 1440 200">
      <defs>
        <linearGradient id="shore-blue">
          <stop offset="0" stopColor="#3c7d98" />
          <stop offset="0.5" stopColor="#56b4b2" />
          <stop offset="1" stopColor="#1e5a77" />
        </linearGradient>
      </defs>
      <path
        className="breaker far"
        d="M0 158C379 166 631 64 860 73S1170 121 1440 14V200H0Z"
        fill="var(--aqua)"
      />
      <path
        className="breaker middle"
        d="M0 123C267 8 377 143 688 125S1110 18 1440 97V200H0Z"
        fill="url(#shore-blue)"
      />
      <path
        className="breaker near"
        d="M0 171C245 106 555 196 859 132S1190 164 1440 128V200H0Z"
        fill="var(--pool)"
      />
      <g className="breaker middle" fill="var(--shine)">
        <rect height="7" rx="4" width="113" x="230" y="109" />
        <rect height="7" rx="4" width="46" x="271" y="124" />
        <rect height="7" rx="4" width="30" x="243" y="136" />
        <rect height="7" rx="4" width="17" x="331" y="124" />
      </g>
    </svg>
  );
}
