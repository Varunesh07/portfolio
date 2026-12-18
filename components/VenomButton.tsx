"use client";
import { useEffect, useRef } from "react";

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
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const connect = async () => {
      if (!media.matches) {
        cleanup?.();
        cleanup = undefined;
        return;
      }
      if (!visible || cleanup) return;
      const { mountLiquid } = await import("./liquid");
      if (disposed || !media.matches || cleanup) return;
      const [base, threads] = button.querySelectorAll("canvas");
      cleanup = mountLiquid(button, base, threads);
    };
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) void connect();
      },
      { rootMargin: "350px" },
    );
    observer.observe(button);
    media.addEventListener("change", connect);
    return () => {
      disposed = true;
      observer.disconnect();
      media.removeEventListener("change", connect);
      cleanup?.();
    };
  }, []);
  return (
    <a className="liquid-contact" ref={ref} href={href}>
      <canvas aria-hidden="true" />
      <canvas aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}
