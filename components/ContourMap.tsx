"use client";

import { useEffect, useRef } from "react";

const CELL = 16; // Distance between two height points, in pixels
const STEP = 0.42; // Height difference between two lines
const HILL = 95; // Size of the hill under the mouse, in pixels

/**
 * A living map. Every frame it calculates a landscape and draws the lines
 * that connect points of the same height (the "marching squares" method).
 * The mouse lifts the landscape into a small hill.
 */
export default function ContourMap({ seed }: { seed: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hill = { x: 0, y: 0, height: 0 };
    let mouse: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let field = new Float32Array(0);
    let visible = true;
    let time = 0;
    let last = 0;
    let skip = false;
    let frame = 0;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.max(1, width * scale);
      canvas.height = Math.max(1, height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      columns = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      field = new Float32Array(columns * rows);
    };

    const moveHill = () => {
      const box = canvas.getBoundingClientRect();
      const inside = !!mouse && mouse.y > box.top && mouse.y < box.bottom;
      if (mouse && inside) {
        const x = mouse.x - box.left;
        const y = mouse.y - box.top;
        if (hill.height < 0.02) Object.assign(hill, { x, y });
        hill.x += (x - hill.x) * 0.16;
        hill.y += (y - hill.y) * 0.16;
      }
      hill.height += ((inside ? 1 : 0) - hill.height) * 0.07;
    };

    const calculateHeights = () => {
      const t = time * 0.05;
      for (let row = 0, k = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++, k++) {
          const x = column * CELL;
          const y = row * CELL;
          const a = x * 0.0034 + seed;
          const b = y * 0.0041 + seed * 0.7;
          let value =
            1.5 * Math.sin(a + 1.3 * Math.sin(b * 0.8 + t) + t) +
            1.3 * Math.cos(b * 1.2 + 1.1 * Math.sin(a * 0.7 - t)) +
            0.7 * Math.sin(a * 2.1 - b * 1.7 + t * 2);
          if (hill.height > 0.02) {
            const distance = (x - hill.x) ** 2 + (y - hill.y) ** 2;
            value += 1.5 * hill.height * Math.exp(-distance / (2 * HILL * HILL));
          }
          field[k] = value;
        }
      }
    };

    const draw = () => {
      if (!width || !height) return;
      moveHill();
      calculateHeights();

      const thin = new Path2D();
      const bold = new Path2D();
      for (let row = 0; row < rows - 1; row++) {
        for (let column = 0; column < columns - 1; column++) {
          const k = row * columns + column;
          const [a, b, c, d] = [field[k], field[k + 1], field[k + columns + 1], field[k + columns]];
          const low = Math.min(a, b, c, d);
          const high = Math.max(a, b, c, d);
          const x = column * CELL;
          const y = row * CELL;

          for (let n = Math.ceil(low / STEP); n * STEP < high; n++) {
            const level = n * STEP;
            const p: number[] = []; // Where this line crosses the sides of the square
            if (a < level !== b < level) p.push(x + (CELL * (level - a)) / (b - a), y);
            if (b < level !== c < level) p.push(x + CELL, y + (CELL * (level - b)) / (c - b));
            if (c < level !== d < level) p.push(x + (CELL * (level - d)) / (c - d), y + CELL);
            if (d < level !== a < level) p.push(x, y + (CELL * (level - a)) / (d - a));
            const path = n % 4 === 0 ? bold : thin;
            for (let i = 0; i + 3 < p.length; i += 4) {
              path.moveTo(p[i], p[i + 1]);
              path.lineTo(p[i + 2], p[i + 3]);
            }
          }
        }
      }

      const color = getComputedStyle(canvas).getPropertyValue("--map").trim();
      context.clearRect(0, 0, width, height);
      context.lineCap = "round";
      context.strokeStyle = `rgba(${color}, 0.16)`;
      context.lineWidth = 1;
      context.stroke(thin);
      context.strokeStyle = `rgba(${color}, 0.34)`;
      context.lineWidth = 1.4;
      context.stroke(bold);
    };

    const loop = (now: number) => {
      if (last) time += Math.min(now - last, 60) / 1000;
      last = now;
      skip = !skip; // Draws every second frame, which is smooth enough
      if (visible && !skip) draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      draw();
      if (!reducedMotion.matches) frame = requestAnimationFrame(loop);
    };

    const onMouse = (event: PointerEvent) => {
      mouse = event.pointerType === "touch" ? null : { x: event.clientX, y: event.clientY };
    };

    const sizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const themeObserver = new MutationObserver(draw);

    resize();
    start();
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", onMouse);
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMouse);
      reducedMotion.removeEventListener("change", start);
    };
  }, [seed]);

  return <canvas ref={ref} className="map" aria-hidden="true" />;
}
