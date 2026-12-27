"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import { usePathname } from "next/navigation";
import { name } from "../data/profile";

function Mark() {
  return (
    <svg
      viewBox="0 0 86 96"
      stroke="currentColor"
      strokeWidth="5"
      fill="none"
      aria-hidden
    >
      <polygon pathLength="1" points="43,3 82,26 82,70 43,93 4,70 4,26" />
      <path strokeWidth="7" d="M27 29 43 68 59 29" />
    </svg>
  );
}
function Links({ active, close }: { active: string; close?: () => void }) {
  const home = usePathname() === "/";
  return (
    <ol>
      {["About", "Work", "Products", "Contact"].map((label) => (
        <li key={label}>
          <a
            aria-current={
              active === label.toLowerCase() ? "location" : undefined
            }
            target={home ? undefined : "_blank"}
            rel="noopener"
            onClick={close}
            href={"/#" + label.toLowerCase()}
          >
            {label}
          </a>
        </li>
      ))}
    </ol>
  );
}
export function Navigation() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    header = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => {
    const cancel = () => document.body.classList.add("interacted");
    if (path !== "/" || location.hash) cancel();
    window.addEventListener("keydown", cancel, { once: true });
    window.addEventListener("pointerdown", cancel, { once: true });
    window.addEventListener("touchstart", cancel, { once: true });
    window.addEventListener("wheel", cancel, { once: true });
    let last = window.scrollY;
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function scroll() {
      const y = Math.max(0, window.scrollY);
      const marker = Math.min(innerHeight * 0.35, 280);
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= marker,
      );
      const bottom =
        y + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(bottom && sections.length ? "contact" : current?.id || "");
      header.current?.classList.toggle("compact", y > 0);
      if (y !== last) header.current?.classList.toggle("away", y > last);
      last = y;
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting && e.intersectionRatio >= 0.25) {
            const el = e.target as HTMLElement;
            if (
              el.getBoundingClientRect().top > 0 &&
              !matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              el.animate(
                [
                  { opacity: 0, transform: "translateY(20px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 500,
                  delay: Number(el.dataset.reveal || 200),
                  easing: "cubic-bezier(.645,.045,.355,1)",
                  fill: "backwards",
                },
              );
            observer.unobserve(el);
          }
      },
      { threshold: 0.25 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      observer.disconnect();
      window.removeEventListener("keydown", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("wheel", cancel);
    };
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const content = document.getElementById("page")!;
    content.inert = true;
    document.body.classList.add("blur");
    const resize = () => {
      if (innerWidth > 768) setOpen(false);
    };
    window.addEventListener("resize", resize);
    return () => {
      content.inert = false;
      document.body.classList.remove("blur");
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  function close() {
    setOpen(false);
    toggle.current?.focus();
  }
  return (
    <>
      <header ref={header} className="Header">
        <nav className="Nav" aria-label="Main">
          <div className="logo">
            <Link
              href="/"
              target={path === "/" ? undefined : "_blank"}
              rel="noopener"
              aria-label={name + " home"}
              onClick={() => {
                if (path === "/") window.scrollTo(0, 0);
              }}
            >
              <span className="hex-container">
                <Mark />
              </span>
              <span className="logo-container">
                <Mark />
              </span>
            </Link>
          </div>
          <ThemeSwitch />
          <div className="Links">
            <Links active={active} />
          </div>
          <div
            className={"Menu" + (open ? " open" : "")}
            ref={menu}
            role={open ? "dialog" : undefined}
            aria-modal={open || undefined}
            aria-label={open ? "Navigation" : undefined}
            onKeyDown={(e) => {
              if (!open) return;
              if (e.key === "Escape") close();
              if (e.key === "Tab") {
                const last = menu.current?.querySelector(
                  "li:last-child a",
                ) as HTMLElement;
                if (e.shiftKey && document.activeElement === toggle.current) {
                  e.preventDefault();
                  last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  toggle.current?.focus();
                }
              }
            }}
          >
            <button
              type="button"
              ref={toggle}
              className="HamburgerButton"
              aria-expanded={open}
              aria-controls="drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              <span className="ham-box">
                <span className="ham-box-inner" />
              </span>
            </button>
            {open && <div className="shade" onClick={close} />}
            <aside id="drawer" className="Sidebar" aria-hidden={!open}>
              <nav aria-label="Mobile">
                <Links active={active} close={close} />
              </nav>
            </aside>
          </div>
        </nav>
      </header>
    </>
  );
}
