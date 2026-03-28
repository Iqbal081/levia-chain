import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import logoImg from '../assets/logo_levia.jpeg';

const STATS = [
  { value: '400K+', label: 'TPS', color: '#00e5ff' },
  { value: '0.4s', label: 'Finality', color: '#a78bfa' },
  { value: '$0.001', label: 'Avg Fee', color: '#10b981' },
  { value: '100+', label: 'dApps', color: '#f97316' },
];

const TICKER_ITEMS = [
  'LEVIA TOKEN DEPLOYER LIVE', 'MULTICHAIN BRIDGE BETA', 'LEVIA TESTNET OPEN', 
  'AI x WEB3 INTEGRATION', 'EVM COMPATIBLE', 'ZERO-KNOWLEDGE PROOFS',
  'LEVIA TOKEN DEPLOYER LIVE', 'MULTICHAIN BRIDGE BETA', 'LEVIA TESTNET OPEN',
  'AI x WEB3 INTEGRATION', 'EVM COMPATIBLE', 'ZERO-KNOWLEDGE PROOFS',
];

export default function Hero() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particles
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.5,
      color: Math.random() > 0.5 ? '#00e5ff' : '#7c3aed',
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Connection lines
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = '#00e5ff';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
          }
        });
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Canvas bg */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Gradient orbs */}
      <div style={{
        position: 'absolute',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)',
        top: '-100px', left: '-100px',
        animation: 'orb-float 8s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)',
        bottom: '-100px', right: '-100px',
        animation: 'orb-float 10s ease-in-out infinite reverse',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 'calc(var(--nav-height) + 60px)', paddingBottom: '60px' }}>
        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '60px', alignItems: 'center' }}>
          {/* Left content */}
          <div>
        {/* Badge */}
        <div style={{ marginBottom: '32px', animation: 'fade-up 0.6s ease forwards' }}>
          <span className="badge">
            <span className="live-dot" />
            Levia Testnet is Live — Join Now
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 7vw, 6rem)',
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.02em',
          maxWidth: '820px',
          marginBottom: '28px',
          animation: 'fade-up 0.7s 0.1s ease both',
        }}>
          The Full Stack<br />
          for the <span className="gradient-text">Decentralized</span><br />
          Economy
        </h1>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          maxWidth: '560px',
          lineHeight: 1.7,
          marginBottom: '40px',
          animation: 'fade-up 0.7s 0.2s ease both',
        }}>
          Levia Chain is a sovereign Layer 1 blockchain engineered for speed, security, and scalability. Deploy tokens, launch dApps, and build the future of Web3 — all in one ecosystem.
        </p>

        {/* CTA */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '14px',
          marginBottom: '80px',
          animation: 'fade-up 0.7s 0.3s ease both',
        }}>
          <a href="#developers" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 32px' }}>
            Start Building <ArrowRight size={18} />
          </a>
          <a href="#technology" className="btn-secondary" style={{ fontSize: '1rem', padding: '16px 32px' }}>
            Explore the Chain
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1px',
          background: 'var(--border)',
          borderRadius: '16px',
          overflow: 'hidden',
          maxWidth: '640px',
          animation: 'fade-up 0.7s 0.4s ease both',
        }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{
              background: 'var(--bg-primary)',
              padding: '24px 20px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                color: s.color,
                marginBottom: '4px',
                textShadow: `0 0 20px ${s.color}40`,
              }}>{s.value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
          </div>{/* end left column */}

          {/* Right column — mascot logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fade-up 0.8s 0.3s ease both',
          }}>
            <div style={{ position: 'relative' }}>
              {/* Glow ring behind image */}
              <div style={{
                position: 'absolute',
                inset: '-16px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,229,255,0.18) 0%, rgba(124,58,237,0.12) 50%, transparent 75%)',
                animation: 'orb-float 6s ease-in-out infinite',
              }} />
              {/* Spinning ring */}
              <div style={{
                position: 'absolute',
                inset: '-6px',
                borderRadius: '50%',
                border: '2px dashed rgba(0,229,255,0.2)',
                animation: 'spin-slow 20s linear infinite',
              }} />
              <img
                src={logoImg}
                alt="Levia Chain Mascot"
                style={{
                  width: 'clamp(200px, 20vw, 300px)',
                  height: 'clamp(200px, 20vw, 300px)',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  border: '3px solid rgba(0,229,255,0.35)',
                  boxShadow: '0 0 40px rgba(0,229,255,0.25), 0 0 80px rgba(124,58,237,0.15)',
                  display: 'block',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </div>
          </div>
        </div>{/* end two-column grid */}

      </div>

      {/* Ticker */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        background: 'rgba(0,229,255,0.04)',
        borderTop: '1px solid rgba(0,229,255,0.1)',
        padding: '12px 0',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'flex',
          gap: '60px',
          animation: 'ticker 30s linear infinite',
          whiteSpace: 'nowrap',
        }}>
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--accent-cyan)',
              letterSpacing: '0.1em',
              opacity: 0.6,
            }}>
              ◆ {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
