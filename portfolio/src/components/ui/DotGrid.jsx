import { useEffect, useRef } from "react";

const GAP = 26; // space between dots
const SIZE = 1.2; // resting dot radius
const REACH = 130; // how far the cursor's effect extends
const PUSH = 12; // how far dots move away from the cursor
const GROW = 1.4; // extra radius right under the cursor
const ACCENT = "#8b7cf6"; // color of dots near the cursor

// Dot grid drawn on a canvas. Dots near the cursor move away, grow and
// turn violet, then settle back.
function DotGrid({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let color = "";
    let strength = 0; // 0 = no effect, 1 = full effect
    const mouse = { x: 0, y: 0, active: false }; // screen position
    const lens = { x: 0, y: 0 }; // smoothed position inside the canvas

    const draw = () => {
      raf = 0;
      const rect = canvas.getBoundingClientRect();
      const tx = mouse.x - rect.left;
      const ty = mouse.y - rect.top;

      if (mouse.active) {
        if (strength < 0.01) {
          lens.x = tx;
          lens.y = ty;
        }
        lens.x += (tx - lens.x) * 0.2;
        lens.y += (ty - lens.y) * 0.2;
      }
      const goal = mouse.active ? 1 : 0;
      strength += (goal - strength) * 0.1;
      if (Math.abs(goal - strength) < 0.005) strength = goal;

      ctx.clearRect(0, 0, width, height);

      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const dx = x - lens.x;
          const dy = y - lens.y;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / REACH) * strength;
          const push = reduceMotion ? 0 : (near * near * PUSH) / (dist || 1);
          const px = x + dx * push;
          const py = y + dy * push;

          ctx.beginPath();
          ctx.arc(px, py, SIZE + near * GROW, 0, Math.PI * 2);
          ctx.globalAlpha = 0.28;
          ctx.fillStyle = color;
          ctx.fill();
          if (near > 0) {
            ctx.globalAlpha = Math.min(1, near * 1.6);
            ctx.fillStyle = ACCENT;
            ctx.fill();
          }
        }
      }

      // Keep animating only while something is still changing
      const moving =
        strength !== goal ||
        (mouse.active && Math.hypot(tx - lens.x, ty - lens.y) > 0.3);
      if (moving) raf = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wake();
    };

    // The dots follow the text color, so they work in light and dark mode
    const readColor = () => {
      color = getComputedStyle(canvas).color;
      wake();
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      wake();
    };
    const onLeave = () => {
      mouse.active = false;
      wake();
    };
    const onUp = (e) => {
      if (e.pointerType !== "mouse") onLeave(); // finger lifted
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    readColor();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onLeave);
    window.addEventListener("scroll", wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      sizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("scroll", wake);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`text-foreground ${className}`}
    />
  );
}

export default DotGrid;
