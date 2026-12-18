"use client";
import { useEffect, useRef } from "react";
import { requestMotion, subscribeMotion } from "./pointerMotion";

const clamp = (v: number, limit: number) =>
  Math.max(-limit, Math.min(limit, v));

// Fan the roots along the capsule. Each closed curve tapers to a fine
// strand, with a shared trailing control point for the viscous bend.
function strands(
  x: number,
  y: number,
  lagX: number,
  lagY: number,
  strength: number,
) {
  const center = clamp(x, 52);
  const distance = Math.hypot(x - center, y);
  const nx = (x - center) / (distance || 1),
    ny = y / (distance || 1);
  const length = Math.max(0, distance - 23) * strength;
  if (length < 0.4) return ["", ""];
  const baseX = center + nx * 18,
    baseY = ny * 18;
  const tipX = baseX + nx * (length + 5),
    tipY = baseY + ny * (length + 5);
  const bend = clamp((lagY - y) * nx - (lagX - x) * ny, 38);
  const scale = Math.min(1, length / 38);
  let main = "",
    accent = "";
  for (let i = -3; i <= 3; i++) {
    const spread = i * (6 + 5 * Math.abs(ny)) * scale;
    const sx = baseX - ny * spread;
    const sy = baseY + nx * spread;
    const drift =
      scale *
      (bend * (0.58 + 0.11 * i) + Math.sin(i * 4 + x * 0.04 + y * 0.035) * 10);
    const curl = scale * Math.cos(i * 3 + y * 0.055) * 9;
    const point = (a: number, b: number) => a.toFixed(1) + " " + b.toFixed(1);
    const side = (offset: number, t: number) => {
      if (t === 0) {
        // Project both edges inside the capsule, including at its rounded ends.
        const a = sx - ny * offset,
          b = sy + nx * offset;
        const axis = clamp(a, 52);
        const shrink = 20 / Math.max(20, Math.hypot(a - axis, b));
        return point(axis + (a - axis) * shrink, b * shrink);
      }
      const shift =
        offset +
        drift * Math.sin(t * Math.PI) +
        curl * Math.sin(t * 2 * Math.PI);
      return point(
        sx + (tipX - sx) * t - ny * shift,
        sy + (tipY - sy) * t + nx * shift,
      );
    };
    const width = (i === 0 ? 14 : 8) * scale;
    const end = 1 - Math.abs(i) * 0.022;
    const path = `M${side(-width, 0)} C${side(1, 0.22)} ${side(-1, 0.68)} ${side(-0.6, end)} L${side(0.6, end)} C${side(1, 0.68)} ${side(-1, 0.22)} ${side(width, 0)}Z`;
    if (i === -2 || i === 2) accent += path;
    else main += path;
  }
  return [main, accent];
}

export default function VenomButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const button = ref.current!;
    const [main, accent] = button.querySelectorAll("path");
    let rect: DOMRect | undefined;
    let x = 0,
      y = 0,
      lagX = 0,
      lagY = 0,
      strength = 0,
      velocity = 0,
      active = false;
    const invalidate = () => {
      rect = undefined;
      requestMotion();
    };
    const observer = new ResizeObserver(invalidate);
    // The section's entrance animation briefly translates its children.
    const section = button.closest("section")!;
    observer.observe(button);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);
    const unsubscribe = subscribeMotion((pointer, step, reset) => {
      if (reset || (!active && !pointer)) {
        main.removeAttribute("d");
        accent.removeAttribute("d");
        strength = velocity = 0;
        active = false;
        return false;
      }
      if (!rect || section.getAnimations().length)
        rect = button.getBoundingClientRect();
      const dx = pointer ? pointer.x - rect.left - rect.width / 2 : x;
      const dy = pointer ? pointer.y - rect.top - rect.height / 2 : y;
      const gap = Math.hypot(dx - clamp(dx, 52), dy) - 23;
      const near = pointer && gap < 143 && gap > 0;
      if (!near && !active) return false;
      if (near && !active) {
        x = lagX = dx;
        y = lagY = dy;
        active = true;
      }
      const follow = 1 - Math.pow(0.55, step);
      if (near) {
        x += (dx - x) * follow;
        y += (dy - y) * follow;
      }
      const lag = 1 - Math.pow(0.86, step);
      lagX += (x - lagX) * lag;
      lagY += (y - lagY) * lag;
      const reach = Math.max(1, Math.hypot(x - clamp(x, 52), y) - 23);
      // Bound the upward pull so it never crosses the contact paragraph.
      const cap = Math.min(
        rect.left - 8,
        y < 0
          ? Math.min(100, (44 * Math.hypot(x - clamp(x, 52), y)) / -y)
          : 100,
      );
      const target = near ? Math.min(1, cap / reach, (143 - gap) / 35) : 0;
      for (let t = step; t > 0; t -= 0.5) {
        const dt = Math.min(0.5, t);
        velocity += ((target - strength) * 0.16 - velocity * 0.66) * dt;
        strength += velocity * dt;
      }
      if (!near && strength < 0.003) {
        main.removeAttribute("d");
        accent.removeAttribute("d");
        strength = velocity = 0;
        active = false;
        return false;
      }
      const [body, detail] = strands(
        x,
        y,
        lagX,
        lagY,
        Math.min(1, strength, cap / reach),
      );
      main.setAttribute("d", body);
      accent.setAttribute("d", detail);
      return (
        !near ||
        Math.abs(target - strength) + Math.abs(velocity) > 0.001 ||
        Math.hypot(lagX - dx, lagY - dy) > 0.25
      );
    });
    return () => {
      unsubscribe();
      observer.disconnect();
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
    };
  }, []);
  return (
    <a className="liquid-contact" ref={ref} href={href}>
      <svg viewBox="-75 -23 150 46" aria-hidden focusable="false">
        <path />
        <path />
      </svg>
      <span>{children}</span>
    </a>
  );
}
