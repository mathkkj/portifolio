import { useEffect, useRef } from "react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import type { Container, Particle } from "@tsparticles/engine";

const REPULSE_RADIUS = 140; // px (css), mesmo alcance do modo repulse original
const REPULSE_DURATION = 400; // ms com a velocidade alterada, igual ao original
const REPULSE_MAX_SPEED = 5; // teto da velocidade do empurrao
const REPULSE_STRENGTH = 180; // forca = STRENGTH / distancia, limitada pelo teto

export default function ParticlesBackground() {
  const containerRef = useRef<Container | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    let onPointerDown: ((e: PointerEvent) => void) | undefined;
    let restoreTimer: ReturnType<typeof setTimeout> | undefined;

    (async () => {
      await loadSlim(tsParticles);
      if (cancelled) return;
      const container = await tsParticles.load({
        id: "tsparticles",
        options: {
          fullScreen: { enable: true, zIndex: -1 },
          background: { color: "#0c1110" },
          particles: {
            number: { value: 65 },
            color: { value: ["#b9a5ff", "#8b5cf6", "#e9d5ff"] },
            links: { enable: true, distance: 140, color: "#a78bfa", opacity: 0.25, width: 1 },
            move: { enable: true, speed: 0.8 },
            opacity: { value: 0.55 },
            size: { value: { min: 1, max: 3 } },
          },
          interactivity: {
            detectsOn: "window",
            events: {
              onHover: { enable: true, mode: "grab" },
              // o repulse embutido da lib nao e usado mais: ele divide a
              // forca pela distancia^2, entao clicar em cima da bolinha
              // (distancia 0) vira divisao por zero e ela fica girando.
              // o empurrao do clique e feito logo abaixo, com forca limitada.
              onClick: { enable: false },
            },
            modes: {
              grab: { distance: 150, links: { opacity: 0.5 } },
            },
          },
          detectRetina: true,
        },
      });
      if (!container) return;
      if (cancelled) {
        container.destroy();
        return;
      }
      containerRef.current = container;

      const pushed = new Set<Particle>();
      const restore = () => {
        pushed.forEach((p) => p.velocity.setTo(p.initialVelocity));
        pushed.clear();
      };

      onPointerDown = (e: PointerEvent) => {
        if (container.destroyed) return;
        const ratio = container.retina.pixelRatio || 1;
        const cx = e.clientX * ratio;
        const cy = e.clientY * ratio;
        const near = container.particles.filter((p) => {
          const dx = p.position.x - cx;
          const dy = p.position.y - cy;
          return Math.hypot(dx, dy) <= REPULSE_RADIUS * ratio;
        });
        if (near.length === 0) return;

        if (restoreTimer) clearTimeout(restoreTimer);
        near.forEach((p) => {
          const dx = p.position.x - cx;
          const dy = p.position.y - cy;
          const distRetina = Math.hypot(dx, dy);
          const dist = distRetina / ratio; // distancia em px css
          let ux: number;
          let uy: number;
          if (dist < 1) {
            // clique em cima da bolinha: direcao contraria a velocidade
            // inicial dela, como direcao de fuga estavel
            const iv = p.initialVelocity;
            const len = Math.hypot(iv.x, iv.y);
            if (len > 0) {
              ux = -iv.x / len;
              uy = -iv.y / len;
            } else {
              ux = 1;
              uy = 0;
            }
          } else {
            ux = dx / distRetina;
            uy = dy / distRetina;
          }
          const magnitude = Math.min(REPULSE_MAX_SPEED, REPULSE_STRENGTH / Math.max(dist, 1)) * ratio;
          p.velocity.setTo({ x: ux * magnitude, y: uy * magnitude });
          pushed.add(p);
        });
        restoreTimer = setTimeout(restore, REPULSE_DURATION);
      };
      window.addEventListener("pointerdown", onPointerDown);
    })();

    return () => {
      cancelled = true;
      if (onPointerDown) window.removeEventListener("pointerdown", onPointerDown);
      if (restoreTimer) clearTimeout(restoreTimer);
      containerRef.current?.destroy();
      containerRef.current = undefined;
    };
  }, []);

  return <div id="tsparticles" aria-hidden="true" />;
}
