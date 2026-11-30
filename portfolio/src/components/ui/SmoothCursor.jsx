import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Things that make the cursor grow when hovered
const HOVER_SELECTOR =
  "a, button, [role='button'], img, h1, h2, h3, h4, p, li, label";

// A single triangle that glides after the mouse. Over text, links and
// images it grows but keeps the same color.
// Only shown on devices with a real mouse.
function SmoothCursor() {
  const ref = useRef(null);
  const [enabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches,
  );

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ease = reduceMotion ? 1 : 0.35; // lower = floatier

    let mx = -100;
    let my = -100;
    let x = -100;
    let y = -100;
    let raf = 0;
    let seen = false;

    document.documentElement.classList.add("custom-cursor");

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        x = mx;
        y = my;
        seen = true;
        el.dataset.visible = "true";
      }
    };
    const onOver = (e) => {
      const hit =
        e.target instanceof Element && e.target.closest(HOVER_SELECTOR);
      el.dataset.hover = hit ? "true" : "false";
    };
    const onLeave = () => (el.dataset.visible = "false");
    const onEnter = () => seen && (el.dataset.visible = "true");
    const onDown = () => (el.dataset.down = "true");
    const onUp = () => (el.dataset.down = "false");

    const frame = () => {
      x += (mx - x) * ease;
      y += (my - y) * ease;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return createPortal(
    <div ref={ref} aria-hidden="true" className="cursor-tri">
      <svg viewBox="-2 -2 26 26" width="26" height="26">
        <polygon points="0,0 22,9 9,22" className="cursor-tri-base" />
      </svg>
    </div>,
    document.body,
  );
}

export default SmoothCursor;
