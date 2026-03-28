import { Share2, Send, Code2, ExternalLink } from 'lucide-react';
import logoImg from '../assets/logo_levia.jpeg';

const FOOTER_LINKS = {
  Platform: [
    { label: 'Levia L1 Chain', href: '#technology' },
    { label: 'Token Deployer', href: 'https://levia-c.vercel.app' },
    { label: 'Levia Bridge', href: '#' },
    { label: 'zkProofs', href: '#' },
    { label: 'Levia VM', href: '#' },
  ],
  Ecosystem: [
    { label: 'DeFi', href: '#ecosystem' },
    { label: 'AI x Web3', href: '#ecosystem' },
    { label: 'NFT & Gaming', href: '#ecosystem' },
    { label: 'Levia SDK', href: '#developers' },
    { label: 'Builder Grants', href: '#developers' },
  ],
  Developers: [
    { label: 'Documentation', href: '#' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Testnet Faucet', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Status Page', href: '#' },
  ],
  Community: [
    { label: 'X / Twitter', href: 'https://twitter.com/LeviaCapital' },
    { label: 'Telegram', href: 'https://t.me/airdroplevia' },
    { label: 'Discord', href: '#' },
    { label: 'Newsletter', href: '#community' },
    { label: 'Events', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '80px 0 40px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div className="container">
        {/* Top */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          gap: '60px',
          marginBottom: '60px',
          flexWrap: 'wrap',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: 40, height: 40,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(0,229,255,0.3)',
                boxShadow: '0 0 14px rgba(0,229,255,0.2)',
                flexShrink: 0,
              }}>
                <img src={logoImg} alt="Levia Chain" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem' }}>
                Levia Chain
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '24px' }}>
              The full stack for the decentralized economy. Build the next generation of Web3.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { icon: <Share2 size={16} />, href: 'https://twitter.com/LeviaCapital', label: 'Twitter' },
                { icon: <Send size={16} />, href: 'https://t.me/airdroplevia', label: 'Telegram' },
                { icon: <Code2 size={16} />, href: 'https://github.com', label: 'GitHub' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: 36, height: 36,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,229,255,0.3)'; e.currentTarget.style.color = 'var(--accent-cyan)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '40px',
          }}>
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '16px',
                }}>{category}</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {links.map(link => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '0.87rem',
                          textDecoration: 'none',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                        onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            © 2025 Levia Chain. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a
                key={item}
                href="#"
                style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--text-secondary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
          footer .container > div:first-child > div:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child > div:last-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
