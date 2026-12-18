"use client";
import { useEffect, useRef } from "react";
import { subscribeMotion } from "./pointerMotion";

export default function CursorSpotlight() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layers = [
      layer.current!,
      ...document.querySelectorAll<HTMLElement>(".Header"),
    ];
    function setVisibility(show: boolean) {
      if (show === visible) return;
      visible = show;
      for (const el of layers)
        el.style.setProperty("--spotlight-visible", show ? "1" : "0");
    }
    let x = 0,
      y = 0,
      visible = false;
    return subscribeMotion((pointer, step) => {
      if (!pointer) {
        setVisibility(false);
        return false;
      }
      const rate = visible ? 1 - Math.pow(0.76, step) : 1;
      setVisibility(true);
      x += (pointer.x - x) * rate;
      y += (pointer.y - y) * rate;
      for (const el of layers) {
        el.style.setProperty("--spotlight-x", x + "px");
        el.style.setProperty("--spotlight-y", y + "px");
      }
      return Math.abs(x - pointer.x) + Math.abs(y - pointer.y) > 0.4;
    });
  }, []);
  return <div className="cursor-light" ref={layer} aria-hidden />;
}
