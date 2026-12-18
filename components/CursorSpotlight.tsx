"use client";
import { useEffect, useRef } from "react";
import { subscribeMotion } from "./pointerMotion";

export default function CursorSpotlight() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = layer.current!;
    let x = 0,
      y = 0,
      visible = false;
    return subscribeMotion((pointer, step) => {
      if (!pointer) {
        if (visible) el.style.opacity = "0";
        visible = false;
        return false;
      }
      const rate = visible ? 1 - Math.pow(0.76, step) : 1;
      if (!visible) el.style.opacity = "1";
      visible = true;
      x += (pointer.x - x) * rate;
      y += (pointer.y - y) * rate;
      el.style.setProperty("--spotlight-x", x + "px");
      el.style.setProperty("--spotlight-y", y + "px");
      return Math.abs(x - pointer.x) + Math.abs(y - pointer.y) > 0.4;
    });
  }, []);
  return <div className="cursor-light" ref={layer} aria-hidden />;
}
