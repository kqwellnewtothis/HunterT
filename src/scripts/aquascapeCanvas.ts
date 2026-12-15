interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Bubble {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  alpha: number;
}

interface CanvasPalette {
  waterTint: string;
  surfaceLine: string;
  rippleStroke: string;
  bubbleStroke: string;
}

const getPalette = (): CanvasPalette => {
  const isActinic = document.documentElement.dataset.theme === 'actinic';
  if (isActinic) {
    return {
      waterTint: 'rgba(104, 184, 153, 0.05)',
      surfaceLine: 'rgba(104, 184, 153, 0.45)',
      rippleStroke: 'rgba(104, 184, 153, ',
      bubbleStroke: 'rgba(229, 160, 76, ',
    };
  }
  return {
    waterTint: 'rgba(43, 76, 63, 0.045)',
    surfaceLine: 'rgba(43, 76, 63, 0.38)',
    rippleStroke: 'rgba(43, 76, 63, ',
    bubbleStroke: 'rgba(158, 90, 26, ',
  };
};

export function initAquascapeCanvas(canvasId = 'aquascape-canvas'): void {
  const canvasEl = document.getElementById(canvasId);
  if (!(canvasEl instanceof HTMLCanvasElement)) return;

  const ctx = canvasEl.getContext('2d');
  if (!ctx) return;

  const telemetryEl = document.querySelector<HTMLElement>('[data-canvas-telemetry]');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isVisibleInViewport = true;
  let rafId = 0;
  let lastFrameTime = 0;
  let lastPointerSpawn = 0;
  let palette = getPalette();

  const ripples: Ripple[] = [];
  const bubbles: Bubble[] = [];

  const setTelemetry = (label: string): void => {
    if (telemetryEl) telemetryEl.textContent = label;
  };

  const seedBubbles = (): void => {
    bubbles.length = 0;
    const count = width < 400 ? 7 : 12;
    for (let i = 0; i < count; i += 1) {
      bubbles.push({
        x: width * (0.14 + ((i * 0.67) % 0.72)),
        y: height * (0.25 + ((i * 0.31) % 0.72)),
        radius: 1.2 + (i % 3) * 0.7,
        speedY: 14 + (i % 4) * 5,
        driftPhase: i * 1.1,
        alpha: 0.28 + (i % 3) * 0.12,
      });
    }
  };

  const resize = (): void => {
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = rect.width;
    height = rect.height;
    canvasEl.width = Math.round(width * dpr);
    canvasEl.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedBubbles();
    drawFrame(0.016);
  };

  const spawnRipple = (clientX: number, clientY: number): void => {
    if (reducedMotionQuery.matches || ripples.length > 8) return;
    const rect = canvasEl.getBoundingClientRect();
    const x = Math.max(0, Math.min(width, clientX - rect.left));
    const y = Math.max(height * 0.12, Math.min(height, clientY - rect.top));
    ripples.push({
      x,
      y,
      radius: 4,
      maxRadius: Math.min(72, Math.max(38, width * 0.12)),
      alpha: 0.55,
    });
  };

  const drawFrame = (dtSeconds: number): void => {
    ctx.clearRect(0, 0, width, height);

    const waterlineY = Math.round(height * 0.16);
    ctx.fillStyle = palette.waterTint;
    ctx.fillRect(0, waterlineY, width, height - waterlineY);

    ctx.beginPath();
    ctx.moveTo(0, waterlineY);
    for (let x = 0; x <= width; x += 24) {
      const wave = Math.sin(x * 0.02 + performance.now() * 0.0014) * 1.4;
      ctx.lineTo(x, waterlineY + wave);
    }
    ctx.strokeStyle = palette.surfaceLine;
    ctx.lineWidth = 1;
    ctx.stroke();

    for (const bubble of bubbles) {
      if (dtSeconds > 0 && !reducedMotionQuery.matches) {
        bubble.y -= bubble.speedY * dtSeconds;
        bubble.driftPhase += dtSeconds * 2.2;
        if (bubble.y < waterlineY + 3) {
          bubble.y = height - 8;
        }
      }
      const bx = bubble.x + Math.sin(bubble.driftPhase) * 2.5;
      ctx.beginPath();
      ctx.arc(bx, bubble.y, bubble.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `${palette.bubbleStroke}${bubble.alpha.toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const r = ripples[i];
      r.radius += 46 * dtSeconds;
      r.alpha -= 0.58 * dtSeconds;
      if (r.alpha <= 0.02 || r.radius >= r.maxRadius) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `${palette.rippleStroke}${r.alpha.toFixed(2)})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
  };

  const shouldRun = (): boolean =>
    !reducedMotionQuery.matches && isVisibleInViewport && !document.hidden;

  const stopLoop = (): void => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (reducedMotionQuery.matches) {
      setTelemetry('STATIC');
    } else {
      setTelemetry('SLEEPING');
    }
  };

  const tick = (now: number): void => {
    if (!shouldRun()) {
      stopLoop();
      return;
    }

    const activeRipples = ripples.length > 0;
    const minIntervalMs = activeRipples ? 28 : 83;
    const elapsed = now - lastFrameTime;

    if (elapsed >= minIntervalMs) {
      const dt = Math.min(elapsed / 1000, 0.1);
      lastFrameTime = now;
      drawFrame(dt);
      setTelemetry(activeRipples ? 'RIPPLE 36FPS' : 'IDLE 12FPS');
    }

    rafId = requestAnimationFrame(tick);
  };

  const startLoop = (): void => {
    if (!shouldRun()) {
      drawFrame(0);
      stopLoop();
      return;
    }
    if (!rafId) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      isVisibleInViewport = entry.isIntersecting;
      if (isVisibleInViewport) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.05 }
  );

  observer.observe(canvasEl);

  canvasEl.addEventListener('pointerdown', (event: PointerEvent) => {
    spawnRipple(event.clientX, event.clientY);
    startLoop();
  });

  canvasEl.addEventListener(
    'pointermove',
    (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastPointerSpawn < 220) return;
      lastPointerSpawn = now;
      spawnRipple(event.clientX, event.clientY);
      startLoop();
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  });

  window.addEventListener('dossier:theme-change', () => {
    palette = getPalette();
    drawFrame(0);
  });

  window.addEventListener('resize', resize, { passive: true });
  reducedMotionQuery.addEventListener('change', () => {
    if (reducedMotionQuery.matches) {
      ripples.length = 0;
      drawFrame(0);
      stopLoop();
    } else {
      startLoop();
    }
  });

  resize();
  startLoop();
}
