import { useRef, useState, useEffect } from 'react';
import { Terminal, Copy, Check, ExternalLink, BookOpen, Hammer, Gift } from 'lucide-react';

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return inView;
}

const CODE_TABS = [
  {
    label: 'Install SDK',
    code: `# Install Levia SDK
npm install @levia/sdk

# Or with yarn
yarn add @levia/sdk

# Initialize project
npx levia init my-dapp`,
  },
  {
    label: 'Deploy Token',
    code: `import { LeviaClient, TokenFactory } from '@levia/sdk';

const client = new LeviaClient({
  network: 'mainnet',
  privateKey: process.env.PRIVATE_KEY,
});

const token = await TokenFactory.deploy(client, {
  name: 'My Token',
  symbol: 'MTK',
  totalSupply: '1000000',
  chains: ['levia', 'base', 'bnb'],
});

console.log('Token deployed:', token.address);
// 0x742d35Cc6634C0532925a3b8D4C9C5...`,
  },
  {
    label: 'Call Contract',
    code: `import { LeviaClient } from '@levia/sdk';

const client = new LeviaClient({ network: 'testnet' });

// Read from chain
const balance = await client.getBalance({
  address: '0xYourAddress',
  token: 'LEVIA',
});

// Write to chain
const tx = await client.transfer({
  to: '0xRecipient',
  amount: '100',
  token: 'LEVIA',
});

await tx.wait();
console.log('TX confirmed:', tx.hash);`,
  },
];

const DEV_RESOURCES = [
  { icon: <BookOpen size={18} />, title: 'Documentation', desc: 'Full guides, API reference, and tutorials', link: '#', color: '#00e5ff' },
  { icon: <Terminal size={18} />, title: 'Testnet Faucet', desc: 'Get free LEVIA tokens to test your dApp', link: '#', color: '#10b981' },
  { icon: <Hammer size={18} />, title: 'Dev Hub', desc: 'Starter kits, templates, and examples', link: '#', color: '#7c3aed' },
  { icon: <Gift size={18} />, title: 'Builder Grants', desc: 'Up to $50K for qualified projects', link: '#', color: '#f97316' },
];

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{
      background: 'rgba(0,0,0,0.5)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '12px',
      overflow: 'hidden',
    }}>
      {/* Terminal bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['#ff5f57', '#ffbd2e', '#28c840'].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
          ))}
        </div>
        <button
          onClick={handleCopy}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'none', border: 'none', cursor: 'pointer',
            color: copied ? '#10b981' : 'var(--text-muted)',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-mono)',
            transition: 'color 0.2s',
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre style={{
        padding: '20px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.82rem',
        lineHeight: 1.7,
        color: '#cbd5e1',
        overflowX: 'auto',
        margin: 0,
      }}>
        <code style={{ color: '#e2e8f0' }}>
          {code.split('\n').map((line, i) => {
            // Simple syntax highlighting
            let el = line;
            const isComment = line.trim().startsWith('#') || line.trim().startsWith('//');
            const isString = line.includes("'") || line.includes('"');
            return (
              <div key={i} style={{
                color: isComment ? '#475569' : line.includes('import') || line.includes('const') || line.includes('await') ? '#a78bfa' : line.includes("'") ? '#86efac' : '#e2e8f0',
              }}>
                {line || '\u00A0'}
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}

export default function Developers() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="developers" style={{ padding: '120px 0' }}>
      <div className="container">
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
          {/* Left */}
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(-30px)', transition: 'all 0.7s ease' }}>
            <p className="section-label">Developers</p>
            <h2 className="section-title">
              Ship faster with<br />
              <span className="gradient-text">world-class tooling</span>
            </h2>
            <p className="section-desc" style={{ marginBottom: '40px' }}>
              The Levia SDK gives you everything needed to build, test, and deploy on Levia Chain in minutes — not weeks. TypeScript-first, fully typed, battle-tested.
            </p>

            {/* Resources */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {DEV_RESOURCES.map(r => (
                <a
                  key={r.title}
                  href={r.link}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '16px 20px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--bg-card-hover)';
                    e.currentTarget.style.borderColor = r.color + '40';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'var(--bg-card)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  <div style={{
                    width: 38, height: 38,
                    background: `${r.color}15`,
                    borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: r.color,
                    flexShrink: 0,
                  }}>{r.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '2px' }}>{r.title}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{r.desc}</div>
                  </div>
                  <ExternalLink size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Code */}
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(30px)', transition: 'all 0.7s 0.2s ease' }}>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
              {CODE_TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(i)}
                  style={{
                    padding: '8px 14px',
                    background: activeTab === i ? 'rgba(0,229,255,0.1)' : 'transparent',
                    border: activeTab === i ? '1px solid rgba(0,229,255,0.25)' : '1px solid transparent',
                    borderRadius: '8px',
                    color: activeTab === i ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <CodeBlock code={CODE_TABS[activeTab].code} />

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
              <a href="#" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                Read Docs <ExternalLink size={15} />
              </a>
              <a href="#" className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #developers .container > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
