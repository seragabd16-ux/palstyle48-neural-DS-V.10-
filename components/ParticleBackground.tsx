
import React, { useEffect, useRef } from 'react';

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let mouseX = 0;
    let mouseY = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.05; // Parallax factor
      mouseY = (e.clientY - window.innerHeight / 2) * 0.05;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
      parallaxX: number;
      parallaxY: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5; // Very small, fine dust
        this.speedY = Math.random() * 0.2 + 0.05; // Slow rising thermal
        this.opacity = Math.random() * 0.3; // Low opacity
        this.fadeSpeed = Math.random() * 0.002 + 0.0005;
        this.parallaxX = (Math.random() - 0.5) * 0.5; // Individual depth
        this.parallaxY = (Math.random() - 0.5) * 0.5;
      }

      update() {
        // Vertical Rise (Ash effect)
        this.y -= this.speedY;

        // Wrap around
        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }

        // Twinkle
        this.opacity += this.fadeSpeed;
        if (this.opacity > 0.3 || this.opacity < 0.05) {
            this.fadeSpeed = -this.fadeSpeed;
        }
      }

      draw() {
        if (!ctx) return;
        
        // Apply Parallax Shift
        const drawX = this.x - mouseX * (this.size * 0.5); 
        const drawY = this.y - mouseY * (this.size * 0.5);

        ctx.fillStyle = `rgba(200, 200, 200, ${Math.max(0, this.opacity)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 10000); // Sparse density
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    init();
    animate();

    const handleResize = () => {
        resizeCanvas();
        init();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-[1] mix-blend-screen opacity-40"
    />
  );
};
