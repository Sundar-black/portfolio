import { useEffect, useRef, type RefObject } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Zap } from "lucide-react";
import "./mjolnir.css";

export function Mjolnir({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 300"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M109 134h25l-2 120-10 12-12-12Z"
        fill="#463536"
        stroke="#a38a6a"
        strokeWidth="2"
      />
      <path
        d="m111 148 21 10m-21 5 21 10m-21 5 21 10m-21 5 21 10m-21 5 21 10m-21 5 21 10m-21 5 21 10"
        stroke="#b78f62"
        strokeWidth="4"
      />
      <path
        d="M113 146v101"
        stroke="#e8c494"
        strokeOpacity=".35"
        strokeWidth="3"
      />
      <path d="M107 136h29v12h-29Z" fill="#c5a778" />
      <path d="m108 249 26-1-3 14h-20Z" fill="#bd9c69" />
      <path
        d="M122 262c29 15 15 43-6 23-8-8-9-13-5-20"
        stroke="#967550"
        strokeWidth="5"
      />
      <path
        d="m35 48 24-21h125l23 23v77l-22 21H56l-21-23Z"
        fill="#39302b"
        stroke="#d6ac75"
        strokeWidth="1.5"
      />
      <path d="m35 48 24-21h125l-22 22Z" fill="#e9c78d" />
      <path d="m162 49 22-22 23 23-23 18Z" fill="#ae8151" />
      <path d="m184 68 23-18v77l-22 21Z" fill="#352821" />
      <path d="M35 48h127l22 20v80H56l-21-23Z" fill="#967450" />
      <path
        d="M45 58h112l16 15v64H61l-16-16Z"
        fill="#28211e"
        stroke="#eac490"
        strokeWidth="1.5"
      />
      <path d="m50 63 103 0 15 13v55H64l-14-13Z" fill="#44352a" />
      <path d="m51 63 101 0 16 14H51Z" fill="#64503b" />
      <path
        d="M59 84v31l10 9h82V85l-10-10H69Z"
        stroke="#e0b478"
        strokeOpacity=".32"
      />
      <path
        className="hammer-rune"
        d="m98 78-14 22 20-6-7 25 28-34-23 9 9-16"
        fill="#ffcc33"
        stroke="#fff0bc"
        strokeWidth="1.3"
      />
      <path
        d="m64 43 9-9 8 9m8-9 9 9 9-9m11 9 9-9 9 9m10-9 9 9 9-9"
        stroke="#79502f"
        strokeWidth="1.4"
      />
      <path d="M192 72v54m7-60v54" stroke="#b89461" strokeOpacity=".5" />
      <path d="M36 49h126l22 19" stroke="#fff1ce" strokeWidth="2" />
      <path d="m58 148 4-10h111l12 10" fill="#c4a06d" />
      <path
        d="m75 55 53 0M42 66v35"
        stroke="white"
        strokeOpacity=".4"
        strokeWidth="2"
      />
    </svg>
  );
}

// Fixed silhouettes keep the landscape identical in the frozen impact frame.
const ridges = ["#c36b70", "#8e485f", "#512e50", "#291d39", "#110f23"].map(
  (fill, layer) => {
    let d = "M0 800";
    for (let x = 0; x <= 1440; x += 3) {
      const u = x + 317 * layer;
      const valley = Math.abs(x - 720) / 720;
      const roughness = 37 * Math.sin(u / 76) + 21 * Math.sin(u / 32)
        + 8 * Math.sin(u / 9) + 4 * Math.cos(u * 17);
      const y = 364 + layer * 38 - valley * (130 - layer * 22) + roughness * (0.25 + valley);
      d += `L${x} ${Math.round(y)}`;
    }
    return { fill, d: d + "L1440 800Z" };
  },
);

// A repeatable night sky avoids moving stars when the entrance is replayed.
const stars = Array.from({ length: 180 }, (_, i) => ({
  x: (i * 137.51) % 1440,
  y: (i * i * 3.71) % 315,
  radius: 0.35 + (i % 7) * 0.12,
}));

export function SunsetLandscape() {
  return (
    <svg className="valley" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
      <g fill="#ffebca">
        {stars.map(({ x, y, radius }, i) => (
          <circle key={i} cx={x} cy={y} r={radius} opacity={1 - y / 350} />
        ))}
      </g>
      <g fill="#321d38">
        {[ [404, 266, 1], [432, 254, .65], [456, 272, .48], [999, 282, .75], [1019, 268, .5] ].map(([x, y, size]) => (
          <path key={x} transform={`translate(${x} ${y}) scale(${size})`} d="M-12-4Q-4-4 0 0Q4-6 13-5Q4-3 0 4Q-4-2-12-4" />
        ))}
      </g>
      {ridges.map(({ fill, d }) => <path key={fill} fill={fill} d={d} />)}
    </svg>
  );
}

export function MjolnirButton({
  onStrike,
  disabled,
}: {
  onStrike: () => void;
  disabled: boolean;
}) {
  return (
    <>
      <SunsetLandscape />
      <div className="summit-center">
        <div className="sun-disc" aria-hidden="true">
          <span className="sun-orbit" />
          <Mjolnir className="sun-hammer" />
        </div>
        <p className="summit-welcome">Welcome, I’m</p>
        <h1 id="hero-title">Sundareswaran B</h1>
        <p className="summit-intro">I build mobile apps for Android and iOS with Flutter.</p>
        <button
          type="button"
          className="mjolnir-button"
          onClick={onStrike}
          disabled={disabled}
          aria-controls="portfolio-content"
        >
          <Zap size={17} fill="currentColor" /> Explore my portfolio
          <ArrowRight size={18} />
        </button>
      </div>
    </>
  );
}

type Point = { x: number; y: number };
type Fragment = { points: Point[]; center: Point };

const IMPACT_MS = 480;
const SHATTER_MS = IMPACT_MS + 35;
const HAMMER_DURATION_MS = 860;
const COMPLETE_MS = 1500;

// Shared vertices keep every fragment connected until the moment of impact.
function glassGeometry(
  width: number,
  height: number,
  impact: Point,
): Fragment[] {
  const divisions = width < 600 ? 2 : 3;
  const perimeter: Point[] = [];
  for (let i = 0; i < divisions; i++)
    perimeter.push({ x: (width * i) / divisions, y: 0 });
  for (let i = 0; i < divisions; i++)
    perimeter.push({ x: width, y: (height * i) / divisions });
  for (let i = 0; i < divisions; i++)
    perimeter.push({ x: width * (1 - i / divisions), y: height });
  for (let i = 0; i < divisions; i++)
    perimeter.push({ x: 0, y: height * (1 - i / divisions) });
  const inner = perimeter.map((point, index) => {
    const distance = 0.2 + ((index * 7) % 5) * 0.045;
    return {
      x: impact.x + (point.x - impact.x) * distance,
      y: impact.y + (point.y - impact.y) * distance,
    };
  });
  const fragments: Fragment[] = [];
  const add = (points: Point[]) =>
    fragments.push({
      points,
      center: {
        x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
        y: points.reduce((sum, p) => sum + p.y, 0) / points.length,
      },
    });
  perimeter.forEach((point, index) => {
    const next = (index + 1) % perimeter.length;
    add([impact, inner[index], inner[next]]);
    add([inner[index], point, perimeter[next]]);
    add([inner[index], perimeter[next], inner[next]]);
  });
  return fragments;
}

function freezeHero(source: HTMLDivElement, width: number, height: number) {
  const snapshot = source.cloneNode(true) as HTMLDivElement;
  snapshot
    .querySelectorAll(
      "#portfolio-content, .site-footer, .chapter-indicator, .reading-progress, .skip-link, .gate-announcer",
    )
    .forEach((node) => node.remove());
  snapshot
    .querySelectorAll("[id]")
    .forEach((node) => node.removeAttribute("id"));
  snapshot.classList.add("intro-snapshot");
  snapshot.style.width = `${width}px`;
  snapshot.style.height = `${height}px`;
  snapshot.inert = true;
  snapshot.setAttribute("aria-hidden", "true");
  return snapshot;
}

export function GlassShatter({
  sourceRef,
  onReveal,
  onComplete,
}: {
  sourceRef: RefObject<HTMLDivElement>;
  onReveal: () => void;
  onComplete: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const fragmentsRef = useRef<HTMLDivElement>(null);
  const cracksRef = useRef<SVGSVGElement>(null);
  const hammerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const source = sourceRef.current;
    const overlay = overlayRef.current;
    const cover = coverRef.current;
    const host = fragmentsRef.current;
    const cracks = cracksRef.current;
    const hammer = hammerRef.current;
    if (!source || !overlay || !cover || !host || !cracks || !hammer) {
      onComplete();
      return;
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || document.hidden || typeof hammer.animate !== "function") {
      onComplete();
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const impact = { x: width * 0.5, y: height * 0.48 };
    const disc = source.querySelector(".sun-disc")?.getBoundingClientRect();
    const origin = {
      x: disc ? disc.left + disc.width / 2 : width * 0.3,
      y: disc ? disc.top + disc.height / 2 : height * 0.7,
    };
    const animations: Animation[] = [];
    let frame = 0;
    let finished = false;
    let impacted = false;
    let shattered = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onComplete();
    };
    const animate = (
      element: Element,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      const animation = element.animate(keyframes, { fill: "both", ...options });
      animation.pause();
      animations.push(animation);
    };

    // Keep one frozen hero behind the glass. The fragments are lightweight
    // translucent surfaces, rather than dozens of full DOM copies.
    cover.append(freezeHero(source, width, height));
    const geometry = glassGeometry(width, height, impact);
    const batch = document.createDocumentFragment();
    const svgNS = "http://www.w3.org/2000/svg";
    cracks.setAttribute("viewBox", `0 0 ${width} ${height}`);
    geometry.forEach(({ points, center }, index) => {
      const left = Math.min(...points.map((point) => point.x));
      const top = Math.min(...points.map((point) => point.y));
      const shardWidth = Math.max(...points.map((point) => point.x)) - left;
      const shardHeight = Math.max(...points.map((point) => point.y)) - top;
      const local = points.map((point) => `${point.x - left},${point.y - top}`).join(" ");
      const shard = document.createElement("div");
      shard.className = "glass-fragment";
      Object.assign(shard.style, {
        left: `${left}px`, top: `${top}px`,
        width: `${shardWidth}px`, height: `${shardHeight}px`,
        clipPath: `polygon(${points.map((point) => `${point.x - left}px ${point.y - top}px`).join(",")})`,
        transformOrigin: `${center.x - left}px ${center.y - top}px`,
        "--shard-angle": `${105 + (index % 6) * 23}deg`,
      });
      const edge = document.createElementNS(svgNS, "svg");
      edge.setAttribute("viewBox", `0 0 ${shardWidth} ${shardHeight}`);
      const polygon = document.createElementNS(svgNS, "polygon");
      polygon.setAttribute("points", local);
      edge.append(polygon);
      shard.append(edge);
      batch.append(shard);

      const crack = document.createElementNS(svgNS, "path");
      crack.setAttribute("d", `M${points.map((point) => `${point.x},${point.y}`).join("L")}Z`);
      crack.setAttribute("pathLength", "1");
      cracks.append(crack);

      const dx = center.x - impact.x;
      const dy = center.y - impact.y;
      const turn = (index % 2 ? 1 : -1) * (28 + (index % 5) * 17);
      const travel = 1.5 + (index % 4) * 0.26;
      // A sharp initial impulse followed by gravity, with no slow launch.
      const poses: Keyframe[] = [0, 0.16, 0.4, 0.7, 1].map((t) => ({
        transform: `translate3d(${dx * travel * t}px,${dy * travel * t + height * 0.85 * t * t}px,0) rotate(${turn * t}deg) rotateY(${(index % 2 ? 75 : -65) * t}deg)`,
        opacity: t < 0.4 ? 1 : Math.max(0, (1 - t) / 0.6),
        offset: t,
      }));
      animate(shard, poses, {
        duration: 760 + (index % 3) * 55,
        delay: SHATTER_MS + (index % 3) * 6,
        easing: "linear",
      });
    });
    host.append(batch);
    overlay.style.setProperty("--impact-x", `${impact.x}px`);
    overlay.style.setProperty("--impact-y", `${impact.y}px`);
    const strike = `translate(${impact.x - 90}px, ${impact.y - 66}px) rotate(-15deg)`;
    animate(hammer, [
      {
        transform: `translate(${origin.x - 90}px, ${origin.y - 66}px) rotate(28deg) scale(${(disc?.width ?? 180) / 180}) translateY(-46.5px)`,
        opacity: 1, offset: 0, easing: "ease-out",
      },
      {
        transform: `translate(${origin.x - 75}px, ${origin.y - 120}px) rotate(-45deg) scale(.85)`,
        opacity: 1, offset: 0.12, easing: "cubic-bezier(.2,.6,.3,1)",
      },
      {
        transform: `translate(${impact.x + 55}px, ${impact.y - 245}px) rotate(65deg) scale(1.2)`,
        opacity: 1, offset: 0.34, easing: "cubic-bezier(.7,0,1,1)",
      },
      { transform: strike, opacity: 1, offset: IMPACT_MS / HAMMER_DURATION_MS },
      {
        transform: `translate(${impact.x - 100}px, ${impact.y - 90}px) rotate(-24deg)`,
        opacity: 1, offset: 0.65,
      },
      {
        transform: `translate(${impact.x - 65}px, ${impact.y + 230}px) rotate(-40deg) scale(.8)`,
        opacity: 0, offset: 1,
      },
    ], { duration: HAMMER_DURATION_MS, easing: "linear" });
    animate(cover, [{ opacity: 1 }, { opacity: 0 }], {
      duration: 130, delay: SHATTER_MS, easing: "ease-out",
    });
    animate(cracks, [
      { opacity: 0, offset: 0 },
      { opacity: 1, offset: 0.1 },
      { opacity: 1, offset: 0.35 },
      { opacity: 0, offset: 1 },
    ], { duration: 200, delay: IMPACT_MS });

    // One document timeline aligns contact, fracture and flight, even if a
    // frame is dropped. All animations are prepared before the swing begins.
    // Lay out the revealed page beneath the opaque cover before contact, so
    // the impact frame only has to composite the already prepared surfaces.
    onReveal();
    let start: number | null = null;
    let warmupFrames = 0;
    const tick = () => {
      if (finished) return;
      if (start === null) {
        if (++warmupFrames < 3) {
          frame = requestAnimationFrame(tick);
          return;
        }
        start = document.timeline.currentTime as number;
        animations.forEach((animation) => {
          animation.play();
          animation.startTime = start;
        });
      }
      const elapsed = (document.timeline.currentTime as number) - start;
      if (!impacted && elapsed >= IMPACT_MS) {
        impacted = true;
        overlay.dataset.stage = "impact";
      }
      if (!shattered && elapsed >= SHATTER_MS) {
        shattered = true;
        overlay.dataset.stage = "shatter";
      }
      if (elapsed >= COMPLETE_MS) finish();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    const onVisibility = () => {
      if (document.hidden) finish();
    };
    window.addEventListener("keydown", onEscape);
    window.addEventListener("resize", finish, { once: true });
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", finish, { once: true });
    return () => {
      finished = true;
      cancelAnimationFrame(frame);
      animations.forEach((animation) => animation.cancel());
      cover.replaceChildren();
      host.replaceChildren();
      cracks.replaceChildren();
      window.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", finish);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", finish);
    };
  }, [sourceRef, onReveal, onComplete]);
  return createPortal(
    <div
      className="glass-transition"
      ref={overlayRef}
      data-stage="windup"
      aria-hidden="true"
    >
      <div className="glass-hero-cover" ref={coverRef} />
      <div className="glass-fragments" ref={fragmentsRef} />
      <svg className="glass-cracks" ref={cracksRef} fill="none" />
      <div className="glass-impact-halo" />
      <div className="glass-impact-ring" />
      <div className="strike-hammer" ref={hammerRef}>
        <Mjolnir />
      </div>
    </div>,
    document.body,
  );
}
