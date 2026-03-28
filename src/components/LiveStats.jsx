import { useEffect, useState } from 'react';
import { TrendingUp, Activity, Layers, Coins } from 'lucide-react';

const BASE_STATS = [
  { label: 'Total Transactions', value: 182_459_821, suffix: '', icon: <Activity size={14} />, increment: 12 },
  { label: 'Total Blocks', value: 4_291_034, suffix: '', icon: <Layers size={14} />, increment: 1 },
  { label: 'LEVIA Price', value: 0.0842, suffix: '$', icon: <Coins size={14} />, isPrice: true },
  { label: 'Total dApps', value: 127, suffix: '', icon: <TrendingUp size={14} />, increment: 0 },
];

function formatNumber(n, isPrice) {
  if (isPrice) return n.toFixed(4);
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M';
  if (n >= 1_000) return n.toLocaleString();
  return n.toString();
}

export default function LiveStats() {
  const [stats, setStats] = useState(BASE_STATS);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => prev.map(s => ({
        ...s,
        value: s.increment ? s.value + s.increment + Math.floor(Math.random() * 5) : s.value,
      })));
      setTick(t => t + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      background: 'rgba(0,229,255,0.03)',
      borderTop: '1px solid rgba(0,229,255,0.08)',
      borderBottom: '1px solid rgba(0,229,255,0.08)',
      padding: '16px 0',
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="live-dot" />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--accent-cyan)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Live Network Stats</span>
          </div>

          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {stats.map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--accent-cyan)', opacity: 0.6 }}>{s.icon}</span>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}>
                    {s.suffix}{formatNumber(s.value, s.isPrice)}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
