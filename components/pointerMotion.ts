// One input listener and frame clock for both decorative effects.
type Point = { x: number; y: number };
type Effect = (pointer: Point | null, step: number, reset: boolean) => boolean;
const effects = new Set<Effect>();
let pointer: Point | null = null;
let frame = 0,
  previous = 0;

function tick(now: number) {
  frame = 0;
  const step = previous ? Math.min(2.5, (now - previous) / 16.67) : 1;
  previous = now;
  let moving = false;
  for (const effect of effects) if (effect(pointer, step, false)) moving = true;
  if (moving && !document.hidden) frame = requestAnimationFrame(tick);
  else previous = 0;
}
export function requestMotion() {
  if (!frame && pointer && !document.hidden)
    frame = requestAnimationFrame(tick);
}
function move(e: PointerEvent) {
  if (e.pointerType === "touch") return;
  pointer = { x: e.clientX, y: e.clientY };
  requestMotion();
}
function leave() {
  if (!pointer) return;
  requestMotion();
  pointer = null;
}
function reset() {
  cancelAnimationFrame(frame);
  frame = previous = 0;
  pointer = null;
  for (const effect of effects) effect(null, 1, true);
}
function stop() {
  window.removeEventListener("pointermove", move);
  document.documentElement.removeEventListener("pointerleave", leave);
  window.removeEventListener("blur", leave);
  document.removeEventListener("visibilitychange", reset);
  reset();
}
let media: MediaQueryList;
function configure() {
  stop();
  if (!media.matches) return;
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  window.addEventListener("blur", leave);
  document.addEventListener("visibilitychange", reset);
}
export function subscribeMotion(effect: Effect) {
  effects.add(effect);
  if (effects.size === 1) {
    media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    media.addEventListener("change", configure);
    configure();
  }
  return () => {
    effects.delete(effect);
    if (!effects.size) {
      media.removeEventListener("change", configure);
      stop();
    }
  };
}
