"use client";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore, useRef, useState } from "react";

// Keep the same path commands in every frame so the browser interpolates
// the liquid edge and detached drops without a JavaScript render loop.
function wipeFrames(x: number, y: number) {
  const reach = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  const size = Math.min(42, innerWidth * 0.045);
  const tau = 2 * Math.PI;
  const count = Math.ceil(reach / 12);
  return Array.from({ length: 17 }, (_, frame) => {
    const t = frame / 16;
    const radius = (reach + size * 2) * t;
    const wave = Math.min(1, radius / (size * 3)) * size;
    function point(angle: number, r: number) {
      return [x + Math.cos(angle) * r, y + Math.sin(angle) * r];
    }
    const points = Array.from({ length: count }, (_, i) => {
      const angle = (i * tau) / count;
      const ripple =
        0.5 * Math.sin(13 * angle + 5 * t) +
        0.35 * Math.cos(27 * angle - 9 * t) +
        0.3 * Math.sin(41 * angle + 7 * t);
      return point(angle, radius + wave * ripple);
    });
    const mid = (i: number) => {
      const [a, b] = points[i];
      const [c, d] = points[(i + 1) % count];
      return Math.round((a + c) / 2) + " " + Math.round((b + d) / 2);
    };
    let path = "M" + mid(count - 1);
    points.forEach(([a, b], i) => {
      path += "Q" + Math.round(a) + " " + Math.round(b) + " " + mid(i);
    });
    path += "Z";
    for (let i = 0; i < 34; i++) {
      const phase = i * 2.4;
      const [a, b] = point(
        phase,
        radius + wave * (1.4 + Math.sin(phase * 3 + t * 16)),
      );
      const r = wave * (0.19 + 0.16 * Math.cos(i * 7 + t * 19));
      const diameter = 2 * r;
      const handle = 1.33 * r;
      path += `M${a + r} ${b}c0 ${handle} ${-diameter} ${handle} ${-diameter} 0s${diameter} ${-handle} ${diameter} 0Z`;
    }
    return { clipPath: 'path("' + path + '")' };
  });
}

const subscribe = () => () => {};
export default function ThemeSwitch() {
  const initialLight = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  const [choice, setLight] = useState<boolean>();
  const light = choice ?? initialLight;
  const busy = useRef(false);
  async function toggle(button: HTMLButtonElement) {
    if (busy.current) return;
    const root = document.documentElement;
    const next = light ? "dark" : "light";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        /* Storage may be disabled. */
      }
    };
    setLight(!light);
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }
    busy.current = true;
    try {
      await new Promise((resolve) => setTimeout(resolve, 180));
      const rect = button.getBoundingClientRect();
      const frames = wipeFrames(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      root.classList.add("wiping");
      const transition = document.startViewTransition(apply);
      await transition.ready;
      root.animate(frames, {
        duration: 760,
        easing: "cubic-bezier(.45,0,.55,1)",
        pseudoElement: "::view-transition-new(root)",
      });
      // Keep the default crossfade disabled until both snapshots are gone.
      await transition.finished;
    } catch {
      apply();
    } finally {
      root.classList.remove("wiping");
      busy.current = false;
    }
  }
  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-label="Dark mode"
      aria-checked={!light}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      onClick={(e) => toggle(e.currentTarget)}
    >
      <span className="track">
        <span className="knob">
          {light ? <Sun aria-hidden /> : <Moon aria-hidden />}
        </span>
      </span>
    </button>
  );
}
