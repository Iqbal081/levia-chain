import { useRef, useEffect, useState } from 'react';
import { Share2, Send, Code2, MessageCircle, Users, ArrowRight, Star } from 'lucide-react';

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return inView;
}

const COMMUNITY_LINKS = [
  {
    icon: <Share2 size={22} />,
    name: 'X / Twitter',
    handle: '@LeviaCapital',
    desc: 'News, alpha, and ecosystem updates',
    members: '5.2K',
    color: '#1d9bf0',
    href: 'https://twitter.com/LeviaCapital',
    bg: 'rgba(29,155,240,0.08)',
  },
  {
    icon: <Send size={22} />,
    name: 'Telegram',
    handle: '@airdroplevia',
    desc: 'Community chat & airdrop alerts',
    members: '12.8K',
    color: '#00b2ff',
    href: 'https://t.me/airdroplevia',
    bg: 'rgba(0,178,255,0.08)',
  },
  {
    icon: <Code2 size={22} />,
    name: 'GitHub',
    handle: 'levia-chain',
    desc: 'Open source. Contribute and build.',
    members: '340',
    color: '#f0f6fc',
    href: 'https://github.com',
    bg: 'rgba(240,246,252,0.05)',
  },
  {
    icon: <MessageCircle size={22} />,
    name: 'Discord',
    handle: 'Levia Community',
    desc: 'Technical support and dev chat',
    members: '3.1K',
    color: '#5865f2',
    href: '#',
    bg: 'rgba(88,101,242,0.08)',
  },
];

const TESTIMONIALS = [
  {
    quote: "Levia's token deployer saved us days of setup. Launched on 3 chains in under an hour.",
    author: 'Ahmad R.',
    role: 'DeFi Builder, Indonesia',
    avatar: 'AR',
    color: '#00e5ff',
  },
  {
    quote: "The SDK is impressively well-documented. Onboarded my whole team in an afternoon.",
    author: 'Siti M.',
    role: 'Full-stack Dev, Malaysia',
    avatar: 'SM',
    color: '#7c3aed',
  },
  {
    quote: "HyperDAG consensus is genuinely fast. Our gaming dApp runs with zero-lag UX for users.",
    author: 'Dani P.',
    role: 'GameFi Founder',
    avatar: 'DP',
    color: '#10b981',
  },
];

export default function Community() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <section id="community" style={{ padding: '120px 0' }}>
      <div className="container">
        {/* Header */}
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '64px', opacity: inView ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <p className="section-label" style={{ textAlign: 'center' }}>Community</p>
          <h2 className="section-title" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 20px' }}>
            Join the builders<br />
            shaping <span className="gradient-text">Web3's future</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '460px', margin: '0 auto' }}>
            Over 21,000 developers, investors, and creators are already building on Levia. Come join us.
          </p>
        </div>

        {/* Community Links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
          marginBottom: '80px',
        }}>
          {COMMUNITY_LINKS.map((c, i) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                textDecoration: 'none',
                display: 'block',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease ${i * 0.1}s`,
              }}
            >
              <div style={{
                width: 48, height: 48,
                background: c.bg,
                border: `1px solid ${c.color}25`,
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: c.color,
                marginBottom: '16px',
              }}>{c.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>{c.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: c.color, marginBottom: '8px' }}>{c.handle}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.83rem', marginBottom: '16px' }}>{c.desc}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={13} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  {c.members} members
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ marginBottom: '80px' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '40px',
          }}>What builders are saying</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
          }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.author} className="card" style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease ${0.4 + i * 0.1}s`,
              }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill="#f97316" color="#f97316" />
                  ))}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: 36, height: 36,
                    borderRadius: '50%',
                    background: `${t.color}20`,
                    border: `1px solid ${t.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: t.color,
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{t.author}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0,229,255,0.06), rgba(124,58,237,0.06))',
          border: '1px solid rgba(0,229,255,0.12)',
          borderRadius: '24px',
          padding: '60px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* bg decoration */}
          <div style={{
            position: 'absolute',
            width: '300px', height: '300px',
            background: 'radial-gradient(circle, rgba(0,229,255,0.08), transparent)',
            top: '-100px', left: '50%',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
          }} />

          <p className="section-label" style={{ textAlign: 'center', marginBottom: '16px' }}>Newsletter</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
            fontWeight: 800,
            marginBottom: '12px',
          }}>
            Stay in the <span className="gradient-text">loop</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1rem' }}>
            Get weekly updates on Levia ecosystem, new products, and exclusive builder opportunities.
          </p>

          {subscribed ? (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '16px 28px',
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: '12px',
              color: '#10b981',
              fontWeight: 600,
            }}>
              ✓ You're subscribed! Welcome to the Levia community.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '12px', maxWidth: '440px', margin: '0 auto', flexWrap: 'wrap' }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  minWidth: '200px',
                  transition: 'border-color 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-cyan)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <button type="submit" className="btn-primary">
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
