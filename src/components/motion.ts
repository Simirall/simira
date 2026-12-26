const coordinates = /(-?(?:\d*\.)?\d+) (-?(?:\d*\.)?\d+)/g;

// 隣り合う制御点を一緒に動かし、輪郭を内側にだけ引き込む。
function outlineFrames(d: string, strength: number) {
  return Array.from({ length: 33 }, (_, frame) => {
    const angle = (frame * Math.PI) / 16;
    return d.replace(coordinates, (_, x, y) => {
      const phase = Math.atan2(Number(y) - 0.5, Number(x) - 0.5);
      const sway = strength * (0.5 - 0.5 * Math.cos(2 * phase - angle));
      const drift = strength * (0.5 - 0.5 * Math.sin(3 * phase - angle));
      return `${(+x + (0.5 - x) * sway).toFixed(5)} ${(+y + (0.5 - y) * drift).toFixed(5)}`;
    });
  });
}

// 波の頂点だけを動かし、パスを閉じる辺、反射のマスク、岸辺は固定する。
function crestFrames(path: SVGPathElement, amplitude: number, phase: number) {
  const [crest = "", base] = (path.getAttribute("d") ?? "").split("V");
  if (!crest || !base) return null;
  return Array.from({ length: 25 }, (_, step) => {
    const angle = (step / 24) * 2 * Math.PI;
    const curve = crest.replace(coordinates, (pair, x, y, index) => {
      const a = phase + Number(x) / 153;
      const dy = amplitude * (Math.sin(a - angle) - Math.sin(a));
      const dx =
        index === 1 || index + pair.length === crest.length
          ? 0
          : 2 * amplitude * (Math.cos(a - angle) - Math.cos(a));
      return `${(+x + dx).toFixed(1)} ${(+y + dy).toFixed(1)}`;
    });
    return `${curve}V${base}`;
  });
}

function loop(
  node: SVGElement,
  attribute: string,
  values: (number | string)[],
  duration: number,
  delay = 0,
) {
  const anim = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "animate",
  );
  anim.setAttribute("attributeName", attribute);
  anim.setAttribute("values", values.join(";"));
  anim.setAttribute("dur", `${duration}s`);
  anim.setAttribute("begin", `${delay}s`);
  anim.setAttribute("repeatCount", "indefinite");
  node.appendChild(anim);
}

const pulse = Array.from({ length: 33 }, (_, i) => {
  const angle = (i / 32) * Math.PI * 2;
  return 1 - 0.96 * ((1 - Math.cos(angle)) / 2) ** 2;
});
const drift = Array.from({ length: 49 }, (_, step) => {
  const angle = (step / 48) * 2 * Math.PI;
  return Math.sin(angle) * 0.75 + Math.sin(2 * angle) * 0.25;
});

function populate(svg: SVGSVGElement) {
  if (svg.matches(".image-curve")) {
    const outline = svg.querySelector("path");
    if (!outline) return;
    const isArt = !svg.closest(".feature");
    loop(
      outline,
      "d",
      outlineFrames(outline.getAttribute("d") ?? "", isArt ? 0.095 : 0.065),
      isArt ? 8.6 : 10.2,
    );
    return;
  }
  for (const path of svg.querySelectorAll<SVGPathElement>(
    "mask path[data-phase]",
  )) {
    const phase = Number(path.dataset.phase);
    loop(
      path,
      "opacity",
      pulse,
      (2 * Math.PI) / (1.4 + phase * 0.065),
      0.55 + ((phase * 0.83) % 2.1),
    );
  }
  const title = svg.closest(".canvas");
  const strength = title
    ? svg.closest(".sub")
      ? 9
      : 15
    : svg.matches(".ending")
      ? 8
      : 13;
  const waves = svg.querySelectorAll<SVGPathElement>(
    ".wave, .surface-layers > path, #coast, .ending > path",
  );
  waves.forEach((path, i) => {
    const frames = crestFrames(path, strength, i * 2.3);
    if (frames) loop(path, "d", frames, 7.8 + ((i * 2.7) % 5));
  });
  const reflections = svg.querySelectorAll<SVGRectElement>(
    ".glimmer, .mark > rect, .surface-layers g rect, .ending g rect",
  );
  const horizon = reflections[0]?.y.baseVal.value ?? 0;
  reflections.forEach((rect, i) => {
    const x = rect.x.baseVal.value;
    const y = rect.y.baseVal.value;
    const height = rect.height.baseVal.value;
    // うねりは手前に向かって進み、細かなさざ波はそれぞれの位置で光を反射する。
    const delay = (title ? 1.5 : 0.5) + (y - horizon) * 0.009;
    loop(
      rect,
      "x",
      drift.map((v) => x + height * v),
      4.8,
      delay,
    );
    loop(
      rect,
      "y",
      drift.map((v) => y + height * 0.24 * v),
      4.8,
      delay + 0.7,
    );
    loop(
      rect,
      "fill-opacity",
      [1, 0.97, 0.83, 0.62, 0.55, 0.71, 0.92, 0.98, 1],
      2.3 + (i % 4) * 0.19,
      delay + (i % 3) * 0.23,
    );
  });
  svg.querySelectorAll<SVGPathElement>(".burst").forEach((star, i) => {
    loop(
      star,
      "opacity",
      [1, 0.86, 0.42, 0.25, 0.55, 0.94, 1, 1, 1, 1, 1, 1, 1, 1],
      4.8 + i * 0.41,
      1.6 + i * 0.67,
    );
  });
}

export function observeMotion(paused: boolean) {
  const scenes = document.querySelectorAll<SVGSVGElement>(
    ".canvas svg,.frame,.portrait,.ending,.mark,.image-curve,.app-ripples",
  );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set<SVGSVGElement>();
  function update(svg: SVGSVGElement) {
    if (paused || reduced.matches || !visible.has(svg) || document.hidden) {
      svg.pauseAnimations();
      if (reduced.matches) svg.setCurrentTime(0);
    } else {
      if (!svg.querySelector("animate")) populate(svg);
      svg.unpauseAnimations();
    }
  }
  const sync = () => scenes.forEach(update);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const svg = entry.target as SVGSVGElement;
        if (entry.isIntersecting) visible.add(svg);
        else visible.delete(svg);
        update(svg);
      }
    },
    { rootMargin: "100px" },
  );
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.add("reveal");
          reveal.unobserve(target);
        }
      }
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(
      ".art,.feature,.details .expand,.gallery .expand,.ornament",
    )
    .forEach((el) => {
      reveal.observe(el);
    });
  scenes.forEach((svg) => {
    observer.observe(svg);
  });
  sync();
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    observer.disconnect();
    reveal.disconnect();
    reduced.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}
