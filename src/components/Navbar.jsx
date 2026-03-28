import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import logoImg from '../assets/logo_levia.jpeg';

const navItems = [
  {
    label: 'Platform',
    children: [
      { label: 'Levia L1 Chain', desc: 'Sovereign Layer 1 blockchain', href: '#technology' },
      { label: 'Token Deployer', desc: 'Multi-chain token launcher', href: '#ecosystem' },
      { label: 'Levia Bridge', desc: 'Cross-chain asset transfer', href: '#ecosystem' },
      { label: 'zkProofs', desc: 'Zero-knowledge infrastructure', href: '#technology' },
    ],
  },
  {
    label: 'Ecosystem',
    children: [
      { label: 'DeFi', desc: 'Decentralized finance apps', href: '#ecosystem' },
      { label: 'AI x Web3', desc: 'AI-powered on-chain agents', href: '#ecosystem' },
      { label: 'NFT & Gaming', desc: 'Digital ownership layer', href: '#ecosystem' },
    ],
  },
  { label: 'Developers', href: '#developers' },
  { label: 'Community', href: '#community' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(3,7,18,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: 40, height: 40,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2px solid rgba(0,229,255,0.35)',
              boxShadow: '0 0 16px rgba(0,229,255,0.25)',
              flexShrink: 0,
            }}>
              <img
                src={logoImg}
                alt="Levia Chain Logo"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
              Levia <span className="gradient-text-cyan">Chain</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {navItems.map((item) => (
              <div
                key={item.label}
                style={{ position: 'relative' }}
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.href && !item.children ? (
                  <a
                    href={item.href}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '4px',
                      padding: '8px 14px',
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      textDecoration: 'none',
                      borderRadius: '8px',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                  >
                    {item.label}
                  </a>
                ) : (
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '8px 14px',
                    background: 'none', border: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem', fontWeight: 500,
                    cursor: 'pointer', borderRadius: '8px',
                    transition: 'all 0.2s',
                  }}>
                    {item.label}
                    <ChevronDown size={14} style={{
                      transition: 'transform 0.2s',
                      transform: activeDropdown === item.label ? 'rotate(180deg)' : 'rotate(0)',
                    }} />
                  </button>
                )}

                {/* Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(10,15,30,0.95)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '14px',
                    padding: '8px',
                    minWidth: '240px',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    animation: 'fade-in 0.15s ease',
                  }}>
                    {item.children.map(child => (
                      <a
                        key={child.label}
                        href={child.href}
                        style={{
                          display: 'block',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '2px' }}>
                          {child.label}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{child.desc}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-nav">
            <a href="#developers" className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
              Docs
            </a>
            <a href="#community" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
              Launch App
            </a>
          </div>

          {/* Mobile menu btn */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: 'var(--nav-height)',
          left: 0, right: 0,
          background: 'rgba(3,7,18,0.98)',
          backdropFilter: 'blur(20px)',
          zIndex: 999,
          padding: '20px 24px 32px',
          borderBottom: '1px solid var(--border)',
          animation: 'fade-in 0.2s ease',
        }}>
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href || '#'}
              style={{
                display: 'block',
                padding: '14px 0',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                borderBottom: '1px solid var(--border)',
              }}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <a href="#" className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Docs</a>
            <a href="#" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Launch App</a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
