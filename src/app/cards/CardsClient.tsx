'use client';

import { useState, useMemo } from 'react';
import { Card } from '@/lib/db';
import Link from 'next/link';

const EFFECT_LABELS: Record<string, string> = {
  none:            'Normal',
  hack_3:          '⚠️ Hack (-3)',
  resurrect:       '♻️ Revive Muertes',
  steal:           '🫴 Roba Carta',
  mutual_destruct: '💥 Destrucción Mutua',
  reflect:         '🪞 Refleja Daño',
  half_deck:       '🗑️ 1/2 Mazo Rival',
};

type SortKey = 'name' | 'attack' | 'defense' | 'power';
type SortDir = 'asc' | 'desc';

function CardTile({ card }: { card: Card }) {
  return (
    <div className="playing-card" style={{
      display: 'flex', flexDirection: 'column',
      transition: 'all 0.3s ease',
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center', padding: '0.45rem 0.5rem',
        fontFamily: "'Cinzel Decorative', serif",
        fontWeight: 700, color: 'var(--accent)',
        textTransform: 'uppercase', letterSpacing: '2px',
        borderBottom: '1px solid rgba(255,215,0,0.2)',
        fontSize: '0.6rem', background: 'rgba(0,0,0,0.3)',
      }}>
        ✦ Cartas Perronas ✦
      </div>

      {/* Image */}
      <div className="card-image-wrapper" style={{ flexGrow: 1, minHeight: '160px' }}>
        <img src={card.photo_url} alt={card.name} className="card-image" />
      </div>

      {/* Info */}
      <div style={{
        padding: '0.9rem 1rem',
        background: 'linear-gradient(to bottom, rgba(5,12,22,0.95), rgba(8,16,28,1))',
        borderTop: '1px solid rgba(255,215,0,0.12)',
      }}>
        <h3 style={{
          textAlign: 'center', marginBottom: '0.65rem',
          fontSize: '1rem', fontWeight: 800, color: 'var(--text)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {card.name}
        </h3>

        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '0.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--secondary)', textShadow: '0 0 8px var(--glow-secondary)' }}>
              {card.attack}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>ATK</div>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,215,0,0.12)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--primary)', textShadow: '0 0 8px var(--glow-primary)' }}>
              {card.defense}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>DEF</div>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,215,0,0.12)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--accent)', textShadow: '0 0 8px var(--glow-accent)' }}>
              {card.attack + card.defense}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>POW</div>
          </div>
        </div>

        {/* Effect badge */}
        {card.effect && card.effect !== 'none' && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(155,93,229,0.2), rgba(155,93,229,0.08))',
            border: '1px solid rgba(155,93,229,0.4)',
            padding: '0.25rem 0.5rem', borderRadius: '6px',
            color: '#c084fc', fontSize: '0.7rem', textAlign: 'center', fontWeight: 700,
          }}>
            {EFFECT_LABELS[card.effect] ?? card.effect}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CardsClient({ cards }: { cards: Card[] }) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('power');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [filterEffect, setFilterEffect] = useState<string>('all');

  const filtered = useMemo(() => {
    let list = [...cards];

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c => c.name.toLowerCase().includes(q));
    }

    // Effect filter
    if (filterEffect !== 'all') {
      list = list.filter(c => c.effect === filterEffect);
    }

    // Sort
    list.sort((a, b) => {
      let va = 0, vb = 0;
      if (sortKey === 'name')    { return sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name); }
      if (sortKey === 'attack')  { va = a.attack;  vb = b.attack;  }
      if (sortKey === 'defense') { va = a.defense; vb = b.defense; }
      if (sortKey === 'power')   { va = a.attack + a.defense; vb = b.attack + b.defense; }
      return sortDir === 'asc' ? va - vb : vb - va;
    });

    return list;
  }, [cards, search, sortKey, sortDir, filterEffect]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortBtn = ({ k, label }: { k: SortKey; label: string }) => (
    <button
      onClick={() => toggleSort(k)}
      style={{
        padding: '0.4rem 0.9rem',
        borderRadius: '8px',
        border: sortKey === k ? '1px solid var(--accent)' : '1px solid rgba(255,255,255,0.1)',
        background: sortKey === k ? 'rgba(255,215,0,0.12)' : 'rgba(255,255,255,0.04)',
        color: sortKey === k ? 'var(--accent)' : 'var(--text-muted)',
        fontSize: '0.78rem', fontWeight: 700,
        cursor: 'pointer', letterSpacing: '1px', textTransform: 'uppercase',
        transition: 'all 0.2s ease',
      }}
    >
      {label} {sortKey === k ? (sortDir === 'desc' ? '↓' : '↑') : ''}
    </button>
  );

  return (
    <main className="page-container" style={{ padding: '2rem 1.5rem' }}>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        width: '100%', maxWidth: '1200px', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem',
      }}>
        <div>
          <h1 className="hero-title" style={{ fontSize: '3rem', margin: 0 }}>Colección</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            {filtered.length} de {cards.length} cartas
          </p>
        </div>
        <Link href="/" className="btn btn-secondary" style={{ whiteSpace: 'nowrap' }}>
          ← Menú
        </Link>
      </div>

      {/* Filters bar */}
      <div className="glass-panel" style={{
        width: '100%', maxWidth: '1200px', marginBottom: '2rem',
        padding: '1.25rem 1.5rem',
        display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center',
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="🔍  Buscar carta..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: '260px', flex: '1 1 200px' }}
        />

        {/* Effect filter */}
        <select
          value={filterEffect}
          onChange={e => setFilterEffect(e.target.value)}
          style={{
            padding: '0.65rem 1rem',
            background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,200,150,0.2)',
            borderRadius: '10px', color: 'var(--text)', fontSize: '0.9rem',
            outline: 'none', cursor: 'pointer', flex: '1 1 180px', maxWidth: '220px',
          }}
        >
          <option value="all">Todos los efectos</option>
          {Object.entries(EFFECT_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        {/* Sort buttons */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <SortBtn k="power"   label="Poder" />
          <SortBtn k="attack"  label="ATK" />
          <SortBtn k="defense" label="DEF" />
          <SortBtn k="name"    label="Nombre" />
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '3rem' }}>
          No se encontraron cartas.
        </div>
      ) : (
        <div className="cards-grid" style={{ maxWidth: '1200px', width: '100%' }}>
          {filtered.map(card => (
            <CardTile key={card.id} card={card} />
          ))}
        </div>
      )}
    </main>
  );
}
