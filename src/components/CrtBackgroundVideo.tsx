import React, { useRef, useState, useEffect } from 'react';

/* ==========================================================================
   Continuous Pine & Gold Embers Background Video Component
   - Always loops /background.mp4 with natural fir branches & golden embers
   - High-performance Canvas particle engine with floating glowing sparks
   - Auto-pauses only when scrolled completely out of view for performance
   - Clean, uninterrupted visual background without any upload prompts or buttons
   ========================================================================== */

interface CrtBackgroundVideoProps {
  className?: string;
  videoSrc?: string;
  posterSrc?: string;
  opacity?: number;
}

export const CrtBackgroundVideo: React.FC<CrtBackgroundVideoProps> = ({
  className = '',
  videoSrc = '/background.mp4',
  posterSrc = '/pine-poster.jpg',
  opacity = 0.92,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  // 1. Intersection Observer to optimize resources when scrolling away
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio > 0.05;
        setIsHeroVisible(visible);

        const video = videoRef.current;
        if (video) {
          if (visible) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      {
        threshold: [0, 0.05, 0.2, 0.5]
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  // 2. High-Performance Golden Embers Particle Engine (matching the fir video)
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

    // Particle pool
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.8,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.8 + 0.2,
      pulsingSpeed: Math.random() * 0.03 + 0.01,
      glow: Math.random() > 0.4
    }));

    const render = () => {
      if (!isHeroVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.alpha += Math.sin(Date.now() * p.pulsingSpeed * 0.05) * 0.018;

        // Reset if goes off screen
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentAlpha = Math.max(0.15, Math.min(0.95, p.alpha));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 240, 205, ${currentAlpha})`;
        ctx.shadowColor = '#d4af37';
        ctx.shadowBlur = p.glow ? 8 : 3;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isHeroVisible]);

  return (
    <div 
      ref={containerRef}
      className={`crt-video-viewport absolute inset-0 overflow-hidden select-none pointer-events-none ${className}`}
    >
      {/* 1. Base Layer: Natural Pine Branches Silhouette & Emerald Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
        style={{
          backgroundColor: '#051d10',
          backgroundImage: `
            radial-gradient(ellipse at 50% 45%, rgba(13, 40, 24, 0.3) 0%, rgba(5, 29, 16, 0.95) 100%),
            url("${posterSrc}")
          `,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'contrast(1.15) saturate(1.2)'
        }}
      />

      {/* 2. Continuous HTML5 Video Background Player with Hardware Acceleration */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={posterSrc}
        onLoadedData={() => setIsVideoLoaded(true)}
        className="crt-video-media absolute inset-0 w-full h-full object-cover transition-opacity duration-700 will-change-transform"
        style={{
          opacity: isVideoLoaded ? opacity : 0.85,
          filter: 'contrast(1.18) saturate(1.25) brightness(1.03)'
        }}
      >
        <source src={videoSrc} type="video/mp4" />
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* 3. Floating Golden Dust Sparks Canvas Layer (matching the video's embers) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 will-change-transform"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* 4. Procedural Scanlines Subtle Atmosphere Overlay */}
      <div className="crt-scanline-overlay absolute inset-0 w-full h-full opacity-40 pointer-events-none z-20" />

      {/* 5. Soft Ambient Vignette for Elegant Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05130a] via-[#05130a]/40 to-transparent pointer-events-none z-20" />
      <div className="absolute inset-0 bg-radial-vignette opacity-50 pointer-events-none z-20" />
    </div>
  );
};
