import React, { useEffect, useRef } from 'react';

/* ==========================================================================
   Royal Emerald Ambient Background (No Video)
   - Deep forest emerald & imperial gold gradients
   - Subtle pine silhouetted depth layers
   - Lightweight, gentle golden dust particle canvas
   - Zero video lag or external video dependencies
   ========================================================================== */

export const RoyalAmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Golden dust particles
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.8,
      speedY: Math.random() * -0.4 - 0.15,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.7 + 0.2,
      pulse: Math.random() * 0.02 + 0.01,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render floating golden dust
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * 0.002 + p.x) * 0.005;

        // Wrap around
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentOpacity = Math.max(0.1, Math.min(0.85, p.opacity));

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
        grad.addColorStop(0, `rgba(255, 240, 180, ${currentOpacity})`);
        grad.addColorStop(0.5, `rgba(212, 175, 55, ${currentOpacity * 0.6})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* 1. Deep Imperial Forest Emerald Canvas */}
      <div className="absolute inset-0 bg-[#030d07]" />

      {/* 2. Atmospheric Radial Spotlights (Top Gold Glow & Deep Emerald Center) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(212,175,55,0.18)_0%,rgba(14,48,28,0.4)_40%,transparent_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(34,88,56,0.3)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(197,160,89,0.15)_0%,transparent_50%)]" />

      {/* 3. Subtle Fir Pine Silhouette Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.14] bg-repeat-x bg-bottom"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 400' fill='%23d4af37'%3E%3Cpath d='M0 400 L0 320 L50 240 L40 240 L90 170 L80 170 L130 90 L180 170 L170 170 L220 240 L210 240 L260 320 L300 400 Z M300 400 L300 280 L350 200 L340 200 L390 130 L380 130 L430 50 L480 130 L470 130 L520 200 L510 200 L560 280 L600 400 Z M600 400 L600 310 L650 230 L640 230 L690 160 L680 160 L730 80 L780 160 L770 160 L820 230 L810 230 L860 310 L900 400 Z M900 400 L900 290 L950 210 L940 210 L990 140 L980 140 L1030 60 L1080 140 L1070 140 L1120 210 L1110 210 L1160 290 L1200 400 Z' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '1200px 320px',
        }}
      />

      {/* 4. Canvas Floating Golden Sparks */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 5. Vignette & Bottom Edge Blend */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030d07]/60 via-transparent to-[#05130a]" />
    </div>
  );
};
