import { useRef, useEffect, useState } from 'react';
import { Zap, Lock, Globe, Cpu, ArrowRight, CheckCircle } from 'lucide-react';

const TECH_PILLARS = [
  {
    icon: <Zap size={24} />,
    color: '#00e5ff',
    title: 'Parallel Execution',
    desc: 'Levia processes transactions in parallel using our proprietary HyperDAG consensus, eliminating sequential bottlenecks that plague legacy chains.',
    features: ['400K+ TPS sustained throughput', '0.4s average finality', 'Sub-second cross-shard settlement'],
  },
  {
    icon: <Lock size={24} />,
    color: '#7c3aed',
    title: 'ZK-Native Security',
    desc: 'Zero-knowledge proofs are baked into the protocol layer, not bolted on — enabling private transactions and verifiable computation by default.',
    features: ['Native zkProof generation', 'Privacy-preserving smart contracts', 'Verifiable off-chain compute'],
  },
  {
    icon: <Globe size={24} />,
    color: '#10b981',
    title: 'Omnichain Interop',
    desc: 'Levia Bridge connects to EVM, Solana, and Cosmos ecosystems natively, with trustless messaging across 20+ networks.',
    features: ['EVM full compatibility', 'IBC & Wormhole integrated', 'Unified liquidity layer'],
  },
  {
    icon: <Cpu size={24} />,
    color: '#f97316',
    title: 'AI-Ready Runtime',
    desc: 'On-chain AI agents, verifiable ML inference, and autonomous smart contracts run natively on the Levia Virtual Machine.',
    features: ['On-chain LVM (Levia VM)', 'AI agent framework built-in', 'Deterministic ML inference'],
  },
];

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return inView;
}

function TechCard({ pillar, index }) {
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
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s ease ${index * 0.1}s`,
      }}
    >
      {/* Icon */}
      <div style={{
        width: 52, height: 52,
        background: `${pillar.color}15`,
        border: `1px solid ${pillar.color}30`,
        borderRadius: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: pillar.color,
        marginBottom: '20px',
        transition: 'all 0.3s ease',
        boxShadow: hovered ? `0 0 20px ${pillar.color}30` : 'none',
      }}>
        {pillar.icon}
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.25rem',
        fontWeight: 700,
        marginBottom: '12px',
      }}>{pillar.title}</h3>

      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        lineHeight: 1.7,
        marginBottom: '20px',
      }}>{pillar.desc}</p>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {pillar.features.map(f => (
          <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <CheckCircle size={14} style={{ color: pillar.color, flexShrink: 0 }} />
            {f}
          </li>
        ))}
      </ul>

      {/* Hover glow line */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${pillar.color}, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
        borderRadius: '0 0 16px 16px',
      }} />
    </div>
  );
}

export default function Technology() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef);

  return (
    <section id="technology" style={{ padding: '120px 0' }}>
      {/* Visual separator */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        top: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.2), transparent)',
      }} />

      <div className="container">
        {/* Header */}
        <div ref={headerRef} style={{ marginBottom: '64px', opacity: inView ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <p className="section-label">Architecture</p>
          <h2 className="section-title">
            Built for <span className="gradient-text">the next billion</span><br />
            on-chain users
          </h2>
          <p className="section-desc">
            Levia's modular architecture is engineered from the ground up for mass adoption — combining blazing speed, bulletproof security, and developer-first tooling.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '64px',
        }}>
          {TECH_PILLARS.map((pillar, i) => (
            <TechCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>

        {/* Comparison table teaser */}
        <div className="card" style={{ padding: '40px', background: 'linear-gradient(135deg, rgba(0,229,255,0.03), rgba(124,58,237,0.03))' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
                How Levia compares
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                See how Levia Chain stacks up against Ethereum, Solana, and Sui across key metrics.
              </p>
            </div>
            <a href="#" className="btn-primary">
              View Full Comparison <ArrowRight size={16} />
            </a>
          </div>

          {/* Mini table */}
          <div style={{ marginTop: '32px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr>
                  {['Chain', 'TPS', 'Finality', 'Avg Fee', 'EVM', 'ZK Native'].map(h => (
                    <th key={h} style={{
                      padding: '10px 16px',
                      textAlign: 'left',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.08em',
                      borderBottom: '1px solid var(--border)',
                      textTransform: 'uppercase',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { chain: '🔷 Levia', tps: '400K+', fin: '0.4s', fee: '$0.001', evm: '✓', zk: '✓', highlight: true },
                  { chain: '⟠ Ethereum', tps: '~15', fin: '~12s', fee: '$2–20', evm: '✓', zk: '✗', highlight: false },
                  { chain: '◎ Solana', tps: '65K', fin: '~0.4s', fee: '$0.00025', evm: '✗', zk: '✗', highlight: false },
                  { chain: '🌊 Sui', tps: '297K', fin: '~0.5s', fee: '$0.001', evm: '✗', zk: 'Partial', highlight: false },
                ].map(row => (
                  <tr key={row.chain} style={{ background: row.highlight ? 'rgba(0,229,255,0.04)' : 'transparent' }}>
                    <td style={{ padding: '12px 16px', fontWeight: row.highlight ? 700 : 400, color: row.highlight ? 'var(--accent-cyan)' : 'var(--text-primary)', borderBottom: '1px solid var(--border)' }}>{row.chain}</td>
                    <td style={{ padding: '12px 16px', color: row.highlight ? 'var(--accent-cyan)' : 'var(--text-secondary)', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--border)' }}>{row.tps}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--border)' }}>{row.fin}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--border)' }}>{row.fee}</td>
                    <td style={{ padding: '12px 16px', color: row.evm === '✓' ? '#10b981' : '#ef4444', borderBottom: '1px solid var(--border)' }}>{row.evm}</td>
                    <td style={{ padding: '12px 16px', color: row.zk === '✓' ? '#10b981' : row.zk === 'Partial' ? '#f97316' : '#ef4444', borderBottom: '1px solid var(--border)' }}>{row.zk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
