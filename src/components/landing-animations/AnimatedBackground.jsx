import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animFrame;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.003;
      const { width, height } = canvas;

      ctx.clearRect(0, 0, width, height);

      // Aurora blobs
      const blobs = [
        { x: width * 0.2 + Math.sin(t * 0.7) * 80, y: height * 0.3 + Math.cos(t * 0.5) * 60, r: width * 0.35, color: 'rgba(0,173,181,0.07)' },
        { x: width * 0.75 + Math.cos(t * 0.6) * 100, y: height * 0.6 + Math.sin(t * 0.4) * 80, r: width * 0.3, color: 'rgba(124,58,237,0.055)' },
        { x: width * 0.5 + Math.sin(t * 0.9) * 120, y: height * 0.15 + Math.cos(t * 0.8) * 40, r: width * 0.25, color: 'rgba(0,173,181,0.04)' },
        { x: width * 0.85 + Math.cos(t * 0.5) * 60, y: height * 0.2 + Math.sin(t * 0.7) * 50, r: width * 0.2, color: 'rgba(245,158,11,0.04)' },
      ];

      blobs.forEach(b => {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.color);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.r, b.r * 0.6, t * 0.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Grid lines
      ctx.strokeStyle = 'rgba(0,173,181,0.035)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
      }

      animFrame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }}
    />
  );
}

export function FloatingOrbs() {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {[
        { size: 300, top: '10%', left: '5%', color: '#00ADB5', delay: '0s', dur: '8s' },
        { size: 200, top: '60%', right: '8%', color: '#7C3AED', delay: '2s', dur: '10s' },
        { size: 150, top: '40%', left: '50%', color: '#00ADB5', delay: '4s', dur: '7s' },
        { size: 100, top: '80%', left: '20%', color: '#F59E0B', delay: '1s', dur: '12s' },
      ].map((orb, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: orb.size, height: orb.size,
          top: orb.top, left: orb.left, right: orb.right,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${orb.color}18 0%, transparent 70%)`,
          animation: `floatOrb ${orb.dur} ease-in-out infinite`,
          animationDelay: orb.delay,
          filter: 'blur(20px)',
        }} />
      ))}
    </div>
  );
}
