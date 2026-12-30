import React, { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 270;
const FRAME_DIR = '/frames';
const LERP_FACTOR = 0.22;
const CONCURRENT_LOADS = 8;

function frameSrc(index: number): string {
  const num = String(index + 1).padStart(5, '0');
  return `${FRAME_DIR}/frame_${num}.jpg`;
}

export default function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | undefined)[] = new Array(TOTAL_FRAMES);
    const loaded = new Uint8Array(TOTAL_FRAMES);

    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawnIndex = -1;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let rafId: number | null = null;
    let cancelled = false;

    function findNearestLoaded(index: number): number {
      if (loaded[index]) return index;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const forward = index + offset;
        if (forward < TOTAL_FRAMES && loaded[forward]) return forward;
        const backward = index - offset;
        if (backward >= 0 && loaded[backward]) return backward;
      }
      return -1;
    }

    function drawFrame(index: number) {
      if (!ctx) return;
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
      const readyIndex = findNearestLoaded(clamped);
      if (readyIndex === -1 || readyIndex === lastDrawnIndex) return;

      const img = images[readyIndex];
      if (!img || !img.naturalWidth || !img.naturalHeight) return;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawW: number;
      let drawH: number;
      let drawX: number;
      let drawY: number;

      if (canvasRatio > imgRatio) {
        drawW = canvasWidth;
        drawH = canvasWidth / imgRatio;
        drawX = 0;
        drawY = (canvasHeight - drawH) * 0.5;
      } else {
        drawH = canvasHeight;
        drawW = canvasHeight * imgRatio;
        drawX = (canvasWidth - drawW) * 0.5;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      lastDrawnIndex = readyIndex;
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvasWidth = canvas.width;
      canvasHeight = canvas.height;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      lastDrawnIndex = -1;
      drawFrame(Math.round(currentFrame));
    }

    function updateTargetFromScroll() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        targetFrame = 0;
        return;
      }
      const scrollRange = Math.min(maxScroll, window.innerHeight * 2.2);
      const scrolled = Math.min(scrollRange, Math.max(0, window.scrollY || window.pageYOffset));
      const progress = scrollRange > 0 ? scrolled / scrollRange : 0;
      targetFrame = progress * (TOTAL_FRAMES - 1);
    }

    function tick() {
      if (cancelled) return;
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) < 0.01) {
        currentFrame = targetFrame;
      } else {
        currentFrame += diff * LERP_FACTOR;
      }

      drawFrame(Math.round(currentFrame));

      if (Math.abs(targetFrame - currentFrame) >= 0.01) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function requestTick() {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function loadSingleFrame(index: number): Promise<void> {
      return new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = frameSrc(index);
        images[index] = img;

        const markReady = () => {
          if (cancelled) {
            resolve();
            return;
          }
          loaded[index] = 1;
          if (index === 0 || Math.round(currentFrame) === index || lastDrawnIndex === -1) {
            lastDrawnIndex = -1;
            drawFrame(Math.round(currentFrame));
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(markReady, markReady);
          } else {
            markReady();
          }
        };

        img.onerror = () => resolve();
      });
    }

    async function preloadAllFrames() {
      await loadSingleFrame(0);
      if (cancelled) return;

      const queue: number[] = [];
      const queued = new Uint8Array(TOTAL_FRAMES);
      queued[0] = 1;

      for (let i = 8; i < TOTAL_FRAMES; i += 8) {
        queue.push(i);
        queued[i] = 1;
      }
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!queued[i]) {
          queue.push(i);
        }
      }

      let cursor = 0;
      async function worker() {
        while (cursor < queue.length && !cancelled) {
          const idx = queue[cursor++];
          await loadSingleFrame(idx);
        }
      }

      const workers: Promise<void>[] = [];
      for (let w = 0; w < CONCURRENT_LOADS; w++) {
        workers.push(worker());
      }
      await Promise.all(workers);
    }

    const onScroll = () => {
      updateTargetFromScroll();
      requestTick();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });

    resizeCanvas();
    updateTargetFromScroll();
    preloadAllFrames();

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#e6dcd0]">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
