"use client";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { observeMotion } from "./motion";

type Picture = { src: string; alt: string };
const Theme = createContext<boolean | null>(null);
const Viewer = createContext<(image: Picture) => void>(() => {});
export const useTheme = () => useContext(Theme);
export const useViewer = () => useContext(Viewer);

export function Preferences({
  brand,
  children,
}: {
  brand: ReactNode;
  children: ReactNode;
}) {
  const [dark, setDark] = useState<boolean | null>(null);
  const [paused, setPaused] = useState<boolean | null>(null);
  const automatic = useRef(true);
  const unsaved = useRef(new Map<string, string>());
  function store(name: string, value: string) {
    try {
      localStorage.setItem(name, value);
      unsaved.current.delete(name);
    } catch {
      unsaved.current.set(name, value);
    }
  }
  const active = useRef<ViewTransition | null>(null);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function read(name: string) {
      try {
        return unsaved.current.get(name) ?? localStorage.getItem(name);
      } catch {
        return null;
      }
    }
    function applyTheme(night: boolean) {
      document.documentElement.dataset.mode = night ? "dark" : "light";
      setDark(night);
    }
    function restore() {
      const mode = read("simira-mode");
      automatic.current = mode !== "dark" && mode !== "light";
      applyTheme(automatic.current ? system.matches : mode === "dark");
      const stopped = read("simira-paused") === "yes";
      document.documentElement.toggleAttribute("data-paused", stopped);
      setPaused(stopped);
    }
    function followSystem() {
      if (automatic.current) applyTheme(system.matches);
    }
    restore();
    system.addEventListener("change", followSystem);
    window.addEventListener("pageshow", restore);
    return () => {
      system.removeEventListener("change", followSystem);
      window.removeEventListener("pageshow", restore);
    };
  }, []);
  useEffect(() => {
    if (paused !== null) return observeMotion(paused);
  }, [paused]);
  const transition = useCallback<Transition>(
    (effect, update) => {
      active.current?.skipTransition();
      const root = document.documentElement;
      if (
        !document.startViewTransition ||
        paused ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        update();
        return;
      }
      root.dataset.effect = effect;
      const animation = document.startViewTransition(update);
      active.current = animation;
      animation.finished.finally(() => {
        if (active.current !== animation) return;
        active.current = null;
        delete root.dataset.effect;
      });
    },
    [paused],
  );

  const motionLabel = paused
    ? "ループアニメーションを再生"
    : "ループアニメーションを一時停止";
  const colorLabel = `${dark ? "ライト" : "ダーク"}テーマに切り替える`;
  return (
    <Theme value={dark}>
      <header>
        <div className="bar wrap">
          {brand}
          <button
            aria-label={motionLabel}
            className="motion-toggle"
            onClick={() => {
              store("simira-paused", paused ? "no" : "yes");
              document.documentElement.toggleAttribute("data-paused", !paused);
              setPaused(!paused);
            }}
            title={motionLabel}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="currentColor"
              height="28"
              viewBox="0 0 32 32"
              width="28"
            >
              <rect className="motion-left" height="32" width="32" />
              <rect className="motion-right" height="32" width="32" />
            </svg>
          </button>
          <button
            aria-label={colorLabel}
            id="theme"
            onClick={() => {
              const next = dark ? "light" : "dark";
              transition("theme", () => {
                document.documentElement.dataset.mode = next;
                automatic.current = false;
                store("simira-mode", next);
                flushSync(() => setDark(!dark));
              });
            }}
            title={colorLabel}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="currentColor"
              height="28"
              viewBox="0 0 32 32"
              width="28"
            >
              <mask id="lunar-phase">
                <rect fill="white" height="32" width="32" />
                <circle
                  className="shadow"
                  cx="21"
                  cy="10"
                  fill="black"
                  r="10"
                />
              </mask>
              <circle
                className="orb"
                cx="16"
                cy="16"
                mask="url(#lunar-phase)"
                r="12"
              />
              <path
                className="rays"
                d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2.2 2.2m15.6 15.6L26 26M6 26l2.2-2.2M23.8 8.2L26 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.4"
              />
              <path
                className="starlight"
                d="M22 2Q22.7 8 27 9Q22.7 10 22 16Q21.3 10 17 9Q21.3 8 22 2M29 12Q29.4 15 32 16Q29.4 17 29 20Q28.6 17 26 16Q28.6 15 29 12"
              />
            </svg>
          </button>
        </div>
      </header>
      <ImageViewer transition={transition}>{children}</ImageViewer>
    </Theme>
  );
}

type Transition = (
  effect: "theme" | "zoom-in" | "zoom-out",
  update: () => void,
) => void;
function ImageViewer({
  transition,
  children,
}: {
  transition: Transition;
  children: ReactNode;
}) {
  const [image, setImage] = useState<Picture | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useCallback(
    (picture: Picture) => {
      transition("zoom-in", () => {
        const root = document.documentElement;
        if (window.innerWidth > root.clientWidth)
          root.style.scrollbarGutter = "stable";
        flushSync(() => setImage(picture));
        dialog.current?.showModal();
      });
    },
    [transition],
  );

  function close() {
    transition("zoom-out", () => {
      dialog.current?.close();
      const root = document.documentElement;
      root.style.scrollbarGutter = "";
      flushSync(() => setImage(null));
    });
  }
  return (
    <Viewer value={open}>
      {children}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape は標準の cancel イベントで処理し、閉じるボタンは Enter とスペースで操作できる。 */}
      <dialog
        aria-label={image?.alt}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={close}
        ref={dialog}
      >
        <button aria-label="閉じる" type="button">
          ×
        </button>
        {image && <img alt={image.alt} src={image.src} />}
      </dialog>
    </Viewer>
  );
}
