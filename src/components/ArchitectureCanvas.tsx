import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function ArchitectureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];

    const initNodes = (w: number, h: number) => {
      const count = Math.min(26, Math.max(14, Math.floor((w * h) / 42000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: ((idx * 137.5) % w) * 0.92 + w * 0.04,
        y: ((idx * 89.3) % h) * 0.88 + h * 0.06,
        vx: (((idx % 5) - 2) * 0.07) || 0.05,
        vy: ((((idx + 2) % 5) - 2) * 0.06) || -0.04,
        radius: idx % 4 === 0 ? 2.2 : 1.5,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const maxDist = 170;

      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        if (!prefersReducedMotion) {
          nodeA.x += nodeA.vx;
          nodeA.y += nodeA.vy;
          if (nodeA.x < 16 || nodeA.x > width - 16) nodeA.vx *= -1;
          if (nodeA.y < 16 || nodeA.y > height - 16) nodeA.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeB.x - nodeA.x;
          const dy = nodeB.y - nodeA.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.strokeStyle = `rgba(146, 151, 161, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Subtle traveling packet along selected edges
            if (!prefersReducedMotion && (i + j) % 7 === 0) {
              const progress = ((tick * 0.004 + (i * 0.17)) % 1);
              const px = nodeA.x + dx * progress;
              const py = nodeA.y + dy * progress;
              ctx.beginPath();
              ctx.arc(px, py, 1.4, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(212, 168, 83, ${alpha * 2.8})`;
              ctx.fill();
            }
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 4 === 0
            ? 'rgba(212, 168, 83, 0.35)'
            : 'rgba(244, 244, 245, 0.2)';
        ctx.fill();
      }

      tick += 1;
      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
