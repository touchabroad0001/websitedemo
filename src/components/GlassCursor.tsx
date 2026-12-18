"use client";

import { useEffect, useRef } from "react";

export function GlassCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.documentElement.classList.add("glass-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let textMode = false;
    let rafId = 0;

    const updateClasses = () => {
      ring.style.opacity = visible && !textMode ? "1" : "0";
      dot.style.opacity = visible && !textMode ? "1" : "0";

      ring.dataset.hover = hovering ? "true" : "false";
      ring.dataset.pressed = pressed ? "true" : "false";
      dot.dataset.hover = hovering ? "true" : "false";
      dot.dataset.pressed = pressed ? "true" : "false";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }

      const target = e.target as HTMLElement | null;
      textMode = Boolean(target?.closest("input, textarea, [contenteditable='true']"));
      hovering = Boolean(
        !textMode &&
          target?.closest("a, button, select, summary, [role='button'], label")
      );
      updateClasses();
    };

    const onMouseDown = () => {
      pressed = true;
      updateClasses();
    };

    const onMouseUp = () => {
      pressed = false;
      updateClasses();
    };

    const onMouseLeave = () => {
      visible = false;
      updateClasses();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("glass-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        data-hover="false"
        data-pressed="false"
        className="glass-cursor-ring pointer-events-none fixed left-0 top-0 z-[9999] opacity-0"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        data-hover="false"
        data-pressed="false"
        className="glass-cursor-dot pointer-events-none fixed left-0 top-0 z-[9999] opacity-0"
      />
    </>
  );
}
