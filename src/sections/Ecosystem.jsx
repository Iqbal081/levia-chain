import { useRef, useEffect, useState } from 'react';
import { Rocket, Code2, Coins, Bot, Gamepad2, Layers, ArrowUpRight } from 'lucide-react';

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return inView;
}

const ECOSYSTEM_ITEMS = [
  {
    icon: <Rocket size={20} />,
    color: '#00e5ff',
    tag: 'CORE PRODUCT',
    title: 'Levia Token Deployer',
    desc: 'Deploy multi-chain tokens in under 60 seconds. No code required. ERC-20, BEP-20, Levia-native — all from one dashboard.',
    link: 'https://levia-c.vercel.app',
    linkLabel: 'Launch Deployer',
    status: 'live',
  },
  {
    icon: <Layers size={20} />,
    color: '#7c3aed',
    tag: 'INFRASTRUCTURE',
    title: 'Levia Bridge',
    desc: 'Trustless cross-chain asset bridging connecting Levia to Ethereum, BSC, Base, Solana, and more with under 30-second settlement.',
    link: '#',
    linkLabel: 'Coming Q3 2025',
    status: 'soon',
  },
  {
    icon: <Coins size={20} />,
    color: '#10b981',
    tag: 'DEFI',
    title: 'Levia DEX',
    desc: 'An AMM with concentrated liquidity, limit orders, and cross-chain swaps — all powered by Levia\'s parallel execution engine.',
    link: '#',
    linkLabel: 'Coming Q4 2025',
    status: 'soon',
  },
  {
    icon: <Bot size={20} />,
    color: '#f97316',
    tag: 'AI x WEB3',
    title: 'Levia AI Agents',
    desc: 'Autonomous on-chain agents that can trade, manage liquidity, execute strategies, and interact with dApps — fully verifiable.',
    link: '#',
    linkLabel: 'Research Phase',
    status: 'research',
  },
  {
    icon: <Gamepad2 size={20} />,
    color: '#ec4899',
    tag: 'GAMING & NFT',
    title: 'Levia Play',
    desc: 'A fully on-chain gaming infrastructure layer with composable NFTs, verifiable randomness, and instant in-game economies.',
    link: '#',
    linkLabel: '2026 Roadmap',
    status: 'roadmap',
  },
  {
    icon: <Code2 size={20} />,
    color: '#84cc16',
    tag: 'DEVELOPERS',
    title: 'Levia SDK & Grants',
    desc: 'Build on Levia with TypeScript and Rust SDKs, comprehensive docs, testnet faucet, and up to $50K in builder grants.',
    link: '#developers',
    linkLabel: 'Apply for Grant',
    status: 'live',
  },
];

const STATUS_COLORS = {
  live: '#10b981',
  soon: '#f97316',
  research: '#7c3aed',
  roadmap: '#94a3b8',
};

const STATUS_LABELS = {
  live: '● LIVE',
  soon: '◐ COMING SOON',
  research: '◌ RESEARCH',
  roadmap: '○ ROADMAP',
};

function EcoCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className="card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        transition: `all 0.5s ease ${index * 0.08}s`,
        cursor: 'pointer',
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div style={{
          width: 44, height: 44,
          background: `${item.color}15`,
          border: `1px solid ${item.color}25`,
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: item.color,
          transition: 'all 0.3s',
          boxShadow: hovered ? `0 0 16px ${item.color}30` : 'none',
        }}>
          {item.icon}
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.1em',
          color: STATUS_COLORS[item.status],
        }}>
          {STATUS_LABELS[item.status]}
        </span>
      </div>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        letterSpacing: '0.12em',
        color: item.color,
        marginBottom: '8px',
        opacity: 0.7,
      }}>{item.tag}</div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 700,
        marginBottom: '10px',
        color: 'var(--text-primary)',
      }}>{item.title}</h3>

      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.875rem',
        lineHeight: 1.65,
        marginBottom: '20px',
      }}>{item.desc}</p>

      <a
        href={item.link}
        target={item.link.startsWith('http') ? '_blank' : '_self'}
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: item.color,
          textDecoration: 'none',
          transition: 'gap 0.2s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.gap = '10px'}
        onMouseLeave={e => e.currentTarget.style.gap = '6px'}
      >
        {item.linkLabel}
        <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

export default function Ecosystem() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef);

  return (
    <section id="ecosystem" style={{ padding: '120px 0', background: 'linear-gradient(180deg, transparent, rgba(124,58,237,0.03) 50%, transparent)' }}>
      <div className="container">
        <div ref={headerRef} style={{ marginBottom: '64px', opacity: inView ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <p className="section-label">Ecosystem</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <h2 className="section-title">
                Everything you need to<br />
                <span className="gradient-text">build and ship</span>
              </h2>
              <p className="section-desc">
                From token deployment to AI agents — the Levia ecosystem covers the full product stack for Web3 builders and users alike.
              </p>
            </div>
            <a href="#developers" className="btn-secondary">
              View All Products
            </a>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}>
          {ECOSYSTEM_ITEMS.map((item, i) => (
            <EcoCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
