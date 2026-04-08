'use client';

import Link from 'next/link';
import { Card } from '@/lib/db';
import { useEffect, useState } from 'react';
import { useAdmin } from '@/lib/auth';

/* ── Background floating cards ── */
function BackgroundCards({ cards }: { cards: Card[] }) {
  const [activeCards, setActiveCards] = useState<{
    id: number; card: Card; left: number; top: number;
    scale: number; rotation: number; tx: number; ty: number;
  }[]>([]);

  useEffect(() => {
    if (!cards || cards.length === 0) return;
    let idCounter = 0;
    const interval = setInterval(() => {
      const randomCard = cards[Math.floor(Math.random() * cards.length)];
      setActiveCards(prev => [
        ...prev.slice(-5),
        {
          id: idCounter++,
          card: randomCard,
          left: Math.random() * 80,
          top: Math.random() * 80,
          scale: 0.55 + Math.random() * 0.7,
          rotation: (Math.random() - 0.5) * 40,
          tx: (Math.random() - 0.5) * 200,
          ty: (Math.random() - 0.5) * 200,
        },
      ]);
    }, 4500);
    return () => clearInterval(interval);
  }, [cards]);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {activeCards.map(c => (
        <div
          key={c.id}
          className="menu-bg-card"
          style={{
            left: `${c.left}%`,
            top: `${c.top}%`,
            transform: `scale(${c.scale}) rotate(${c.rotation}deg)`,
            animation: `bgFade 5.5s cubic-bezier(0.4, 0, 0.2, 1) forwards`,
            // @ts-ignore
            '--tx1': '0px', '--ty1': '0px',
            '--tx2': `${c.tx / 2}px`, '--ty2': `${c.ty / 2}px`,
            '--tx3': `${c.tx}px`, '--ty3': `${c.ty}px`,
          }}
        >
          <img src={c.card.photo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ))}
    </div>
  );
}

/* ── Admin Login Modal ── */
function AdminLoginModal({ onClose }: { onClose: () => void }) {
  const { login } = useAdmin();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(user, pass)) {
      onClose();
    } else {
      setError('Credenciales incorrectas');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 10000,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={onClose}>
      <div
        className="glass-panel"
        onClick={e => e.stopPropagation()}
        style={{
          padding: '2.5rem',
          minWidth: '320px',
          border: '1px solid rgba(255,215,0,0.25)',
          boxShadow: '0 0 60px rgba(255,215,0,0.08)',
          animation: shake ? 'shakeModal 0.4s ease' : undefined,
        }}
      >
        <style>{`
          @keyframes shakeModal {
            0%,100% { transform: translateX(0); }
            20%      { transform: translateX(-10px); }
            40%      { transform: translateX(10px); }
            60%      { transform: translateX(-6px); }
            80%      { transform: translateX(6px); }
          }
        `}</style>

        <h2 style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: '1.1rem',
          color: 'var(--accent)',
          textAlign: 'center',
          marginBottom: '1.75rem',
          letterSpacing: '1px',
        }}>
          🔐 Acceso Administrador
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Usuario</label>
            <input
              type="text"
              value={user}
              onChange={e => { setUser(e.target.value); setError(''); }}
              placeholder="admin"
              autoFocus
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Contraseña</label>
            <input
              type="password"
              value={pass}
              onChange={e => { setPass(e.target.value); setError(''); }}
              placeholder="••••"
            />
          </div>

          {error && (
            <div style={{
              color: 'var(--secondary)', fontSize: '0.85rem',
              textAlign: 'center', padding: '0.5rem',
              background: 'rgba(255,71,87,0.1)', borderRadius: '8px',
              border: '1px solid rgba(255,71,87,0.25)',
            }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn" style={{ flex: 1 }}>Entrar</button>
            <button type="button" className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ── MenuClient ── */
export default function MenuClient({ cards }: { cards: Card[] }) {
  const { isAdmin, logout } = useAdmin();
  const [showLogin, setShowLogin] = useState(false);

  return (
    <main className="page-container justify-center relative" style={{ minHeight: '100vh' }}>
      <BackgroundCards cards={cards} />

      {showLogin && <AdminLoginModal onClose={() => setShowLogin(false)} />}

      {/* Main menu content */}
      <div className="flex flex-col items-center gap-8" style={{ position: 'relative', zIndex: 10 }}>

        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: '0.75rem', letterSpacing: '6px',
            color: 'rgba(255,215,0,0.5)', marginBottom: '0.75rem',
          }}>✦ ✦ ✦</div>
          <h1 className="hero-title">Cartas Perronas</h1>
          <div style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: '0.75rem', letterSpacing: '6px',
            color: 'rgba(255,215,0,0.5)', marginTop: '0.75rem',
          }}>✦ ✦ ✦</div>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '1.25rem', letterSpacing: '1px' }}>
            Domina el mazo. Destruye a tus rivales.
          </p>
        </div>

        {/* Nav buttons */}
        <div className="glass-panel" style={{
          padding: '2.5rem 2rem', minWidth: '300px',
          display: 'flex', flexDirection: 'column', gap: '1rem',
          background: 'rgba(5, 12, 22, 0.85)',
          border: '1px solid rgba(255,215,0,0.18)',
          boxShadow: '0 0 60px rgba(255,215,0,0.05), 0 20px 60px rgba(0,0,0,0.6)',
        }}>
          <Link href="/game" className="btn w-full text-center" style={{
            display: 'block',
            background: 'linear-gradient(135deg, #00c896 0%, #00a878 100%)',
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: '1rem', letterSpacing: '1px', color: '#021a10',
          }}>
            ⚔ Jugar
          </Link>

          {/* Cartas — visible para todos */}
          <Link href="/cards" className="btn btn-secondary w-full text-center" style={{ display: 'block' }}>
            🃏 Cartas
          </Link>

          {/* Administrar — solo admins */}
          {isAdmin && (
            <Link href="/manage" className="btn w-full text-center" style={{
              display: 'block',
              background: 'linear-gradient(135deg, rgba(155,93,229,0.6), rgba(100,50,200,0.6))',
              border: '1px solid rgba(155,93,229,0.5)',
              color: '#e9d5ff',
            }}>
              ⚙️ Administrar Cartas
            </Link>
          )}

          {isAdmin && (
            <button onClick={logout} style={{
              background: 'none', border: 'none',
              color: 'var(--text-muted)', fontSize: '0.75rem',
              cursor: 'pointer', textAlign: 'center',
              letterSpacing: '1px', textTransform: 'uppercase',
              padding: '0.25rem', transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--secondary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              Cerrar sesión admin
            </button>
          )}
        </div>

        {/* Footer */}
        <div style={{
          fontSize: '0.7rem', letterSpacing: '3px',
          color: 'rgba(255,215,0,0.2)', textTransform: 'uppercase',
          fontFamily: "'Cinzel Decorative', serif",
        }}>
          Que gane el mejor
        </div>
      </div>

      {/* 🔐 Secret admin button — tiny, bottom-left */}
      {!isAdmin && (
        <button
          onClick={() => setShowLogin(true)}
          title="Admin"
          style={{
            position: 'fixed', bottom: '1.2rem', left: '1.2rem',
            zIndex: 9999,
            width: '22px', height: '22px',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '4px',
            background: 'rgba(255,255,255,0.03)',
            cursor: 'pointer',
            fontSize: '0.6rem',
            color: 'rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255,215,0,0.08)';
            e.currentTarget.style.borderColor = 'rgba(255,215,0,0.3)';
            e.currentTarget.style.color = 'rgba(255,215,0,0.5)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.12)';
          }}
        >
          ⚙
        </button>
      )}
    </main>
  );
}
