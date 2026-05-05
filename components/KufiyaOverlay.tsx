
import React, { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';

interface KufiyaOverlayProps {
  className?: string;
}

export const KufiyaOverlay: React.FC<KufiyaOverlayProps> = ({ className = "fixed inset-0" }) => {
  const { theme } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    
    // Grid Configuration - Diamonds
    const spacing = 60; 
    const rows = Math.ceil(height / spacing) + 4;
    const cols = Math.ceil(width / spacing) + 4;
    const points: Point[] = [];
    
    // Mouse Physics
    let mouseX = -1000;
    let mouseY = -1000;

    interface Point {
      x: number;
      y: number;
      originX: number;
      originY: number;
      vx: number;
      vy: number;
      row: number;
      col: number;
    }

    const init = () => {
      points.length = 0;
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = canvas.width = rect ? rect.width : window.innerWidth;
      height = canvas.height = rect ? rect.height : window.innerHeight;

      const newRows = Math.ceil(height / spacing) + 4;
      const newCols = Math.ceil(width / spacing) + 4;

      // Create Grid Points
      for (let r = 0; r < newRows; r++) {
        for (let c = 0; c < newCols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          
          points.push({
            x: x, y: y,
            originX: x, originY: y,
            vx: 0, vy: 0,
            row: r, col: c
          });
        }
      }
    };

    const update = () => {
      // Physics Constants
      const friction = 0.92; 
      const ease = 0.15; 
      const gravityRadius = 300; 
      const gravityStrength = 15; // Subtle pull

      points.forEach(p => {
        // Relativize mouse coordinates for absolute positioning
        const rect = canvas.getBoundingClientRect();
        const relMouseX = mouseX - rect.left;
        const relMouseY = mouseY - rect.top;

        const dx = relMouseX - p.x;
        const dy = relMouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        let targetX = p.originX;
        let targetY = p.originY;

        // Apply Gravity (Attraction)
        if (dist < gravityRadius) {
          const force = (gravityRadius - dist) / gravityRadius;
          const angle = Math.atan2(dy, dx);
          const pull = force * gravityStrength;
          
          targetX += Math.cos(angle) * pull;
          targetY += Math.sin(angle) * pull;
        }

        // Move point towards target (Elasticity)
        p.vx += (targetX - p.x) * ease;
        p.vy += (targetY - p.y) * ease;
        p.vx *= friction;
        p.vy *= friction;
        
        p.x += p.vx;
        p.y += p.vy;
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      const color = theme === 'dark' ? '255, 255, 255' : '41, 41, 41'; 
      const opacity = 0.15; 
      
      ctx.strokeStyle = `rgba(${color}, ${opacity})`;
      ctx.lineWidth = 1;

      // Draw Diagonals ONLY (The Kufiya Net)
      ctx.beginPath();
      
      points.forEach(p => {
          // Find neighbor: Down-Right (r+1, c+1)
          const neighborDR = points.find(n => n.row === p.row + 1 && n.col === p.col + 1);
          if (neighborDR) {
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(neighborDR.x, neighborDR.y);
          }

          // Find neighbor: Down-Left (r+1, c-1)
          const neighborDL = points.find(n => n.row === p.row + 1 && n.col === p.col - 1);
          if (neighborDL) {
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(neighborDL.x, neighborDL.y);
          }
      });
      
      ctx.stroke();

      // Draw Nodes (Intersections)
      ctx.fillStyle = `rgba(${color}, ${opacity + 0.3})`;
      
      // Only draw nodes at alternating intersections for the "Fishnet" look
      points.forEach(p => {
         if ((p.row + p.col) % 2 === 0) {
            ctx.beginPath();
            // Authentic Leaf/Diamond shape
            ctx.moveTo(p.x, p.y - 3);
            ctx.lineTo(p.x + 3, p.y);
            ctx.lineTo(p.x, p.y + 3);
            ctx.lineTo(p.x - 3, p.y);
            ctx.fill();
         }
      });
    };

    const animate = () => {
      update();
      draw();
      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => {
      init();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    
    setTimeout(init, 100);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <div className={`${className} pointer-events-none z-0 overflow-hidden transition-colors duration-700 ${className.includes('fixed') ? (theme === 'dark' ? 'bg-[#292929]' : 'bg-[#F6F7F5]') : ''}`}>
      <canvas ref={canvasRef} className="absolute inset-0 z-10" />
      {/* Soft Vignette - Applied primarily when full screen fixed */}
      <div className={`absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_0%,${theme === 'dark' ? '#292929' : '#F6F7F5'}_90%)]`} />
    </div>
  );
};
