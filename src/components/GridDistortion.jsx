import React, { useEffect, useRef } from 'react';

export default function GridDistortion({
  imageSrc,
  grid = 15,
  radius = 0.18,
  strength = 0.15,
  relaxation = 0.96,
  mode = 'drag',
  idle = 0.3,
  clickRipple = true,
  intro = true,
  className = '',
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !imageSrc) return;

    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    let animId = null;
    let isDragging = false;
    const cols = grid;
    const rows = grid;
    const count = (cols + 1) * (rows + 1);
    const ox = new Float32Array(count);
    const oy = new Float32Array(count);
    const vx = new Float32Array(count);
    const vy = new Float32Array(count);

    const mouse = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, active: false };
    let time = intro ? 0 : 10;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const applyImpulse = (nx, ny, dx, dy, mult = 1) => {
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const idx = j * (cols + 1) + i;
          const gx = i / cols;
          const gy = j / rows;
          const distX = gx - nx;
          const distY = gy - ny;
          const dist = Math.hypot(distX, distY);
          if (dist < radius) {
            const falloff = (1 - dist / radius) * strength * mult;
            vx[idx] += dx * falloff * 5;
            vy[idx] += dy * falloff * 5;
          }
        }
      }
    };

    const getNormPos = (e) => {
      const rect = container.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };

    const onPointerDown = (e) => {
      isDragging = true;
      const p = getNormPos(e);
      mouse.x = mouse.px = p.x;
      mouse.y = mouse.py = p.y;
      mouse.active = true;

      if (clickRipple) {
        for (let j = 0; j <= rows; j++) {
          for (let i = 0; i <= cols; i++) {
            const idx = j * (cols + 1) + i;
            const distX = i / cols - p.x;
            const distY = j / rows - p.y;
            const dist = Math.hypot(distX, distY) || 0.001;
            if (dist < radius * 1.4) {
              const force = (1 - dist / (radius * 1.4)) * strength * 0.45;
              vx[idx] += (distX / dist) * force;
              vy[idx] += (distY / dist) * force;
            }
          }
        }
      }
    };

    const onPointerMove = (e) => {
      const p = getNormPos(e);
      const dx = p.x - mouse.px;
      const dy = p.y - mouse.py;
      mouse.px = p.x;
      mouse.py = p.y;
      mouse.x = p.x;
      mouse.y = p.y;
      mouse.active = true;

      if (mode !== 'drag' || isDragging) {
        applyImpulse(p.x, p.y, dx, dy, 1);
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const render = () => {
      time += 0.016;
      const w = container.clientWidth;
      const h = container.clientHeight;

      if (img.complete && img.naturalWidth > 0 && w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);

        // Cover-fit source image
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = w / h;
        let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
        if (imgRatio > boxRatio) {
          sw = img.naturalHeight * boxRatio;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / boxRatio;
          sy = (img.naturalHeight - sh) * 0.15;
        }

        const cellW = w / cols;
        const cellH = h / rows;
        const srcCellW = sw / cols;
        const srcCellH = sh / rows;

        for (let j = 0; j <= rows; j++) {
          for (let i = 0; i <= cols; i++) {
            const idx = j * (cols + 1) + i;
            const idleX = idle ? Math.sin(time * 1.4 + j * 0.4) * idle * 0.004 : 0;
            const idleY = idle ? Math.cos(time * 1.2 + i * 0.4) * idle * 0.004 : 0;

            vx[idx] = (vx[idx] - ox[idx] * 0.04) * relaxation;
            vy[idx] = (vy[idx] - oy[idx] * 0.04) * relaxation;
            ox[idx] += vx[idx] + idleX;
            oy[idx] += vy[idx] + idleY;
          }
        }

        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const idx = j * (cols + 1) + i;
            const dx = i * cellW + ox[idx] * w;
            const dy = j * cellH + oy[idx] * h;
            ctx.drawImage(
              img,
              sx + i * srcCellW,
              sy + j * srcCellH,
              srcCellW + 0.5,
              srcCellH + 0.5,
              dx,
              dy,
              cellW + 1,
              cellH + 1
            );
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    img.onload = () => {
      if (!animId) animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [imageSrc, grid, radius, strength, relaxation, mode, idle, clickRipple, intro]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', cursor: mode === 'drag' ? 'grab' : 'default' }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
}
