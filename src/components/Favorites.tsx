import type { CSSProperties } from "react";
import { Motif } from "./Motif";

const favorites = [
  "React",
  "Misskey",
  "Galaxy",
  "福丸小糸",
  "松屋",
  "マーボーカレー",
] as const;

const seconds = 3;
const cycle = favorites.length * seconds;
const slot = 100 / favorites.length;
const fade = slot * 0.16;

export function Favorites() {
  return (
    <>
      <style>{`@keyframes reel {
  0%, ${slot - fade}% { opacity: 1; translate: 0 0; }
  ${slot}% { opacity: 0; translate: 0 -100%; }
  ${slot * 1.02}%, ${100 - fade}% { opacity: 0; translate: 0 100%; }
  100% { opacity: 1; translate: 0 0; }
}`}</style>
      <ul
        className="favorites"
        style={{ "--cycle": `${cycle}s` } as CSSProperties}
      >
        {favorites.map((name, index) => (
          <li
            key={name}
            style={{ animationDelay: `${index * seconds - cycle}s` }}
          >
            <Motif name={name} />
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
