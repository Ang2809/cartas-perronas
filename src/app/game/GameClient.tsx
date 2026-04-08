'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/lib/db';
import Link from 'next/link';

function CardView({ card, faceDown = false, onClick }: { card?: Card | null, faceDown?: boolean, onClick?: () => void }) {
  if (faceDown) {
    return (
      <div
        className="shuffle-card"
        style={{ position: 'relative', width: '190px', height: '285px', cursor: onClick ? 'pointer' : 'default' }}
        onClick={onClick}
      />
    );
  }

  if (!card) {
    return (
      <div
        className="playing-card"
        style={{
          width: '190px', height: '285px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px dashed rgba(255,215,0,0.15)',
          background: 'rgba(10,18,30,0.5)',
        }}
      >
        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Espacio Vacío</span>
      </div>
    );
  }

  const isEvolved = card.effect === 'fusion_evolved';

  return (
    <div
      className="playing-card"
      style={{
        display: 'flex', flexDirection: 'column', width: '190px', height: '285px',
        cursor: onClick ? 'pointer' : 'default',
        ...(isEvolved ? {
          border: '2px solid #ffd700',
          boxShadow: '0 0 30px rgba(255,215,0,0.6), 0 0 60px rgba(255,150,0,0.3)',
          background: 'linear-gradient(160deg, #1a1500 0%, #0d1000 100%)',
        } : {}),
      }}
      onClick={onClick}
    >
      {/* Card header badge */}
      <div style={{
        textAlign: 'center', padding: '0.45rem 0.5rem',
        fontFamily: "'Cinzel Decorative', serif",
        fontWeight: 700,
        color: isEvolved ? '#fff' : 'var(--accent)',
        textTransform: 'uppercase', letterSpacing: '2px',
        borderBottom: isEvolved ? '1px solid rgba(255,215,0,0.6)' : '1px solid rgba(255,215,0,0.2)',
        fontSize: '0.65rem',
        background: isEvolved
          ? 'linear-gradient(90deg, rgba(255,180,0,0.3), rgba(255,100,0,0.3))'
          : 'rgba(0,0,0,0.3)',
      }}>
        {isEvolved ? '⚡ FUSIÓN LEGENDARIA ⚡' : '✦ Cartas Perronas ✦'}
      </div>

      {/* Card image */}
      <div className="card-image-wrapper" style={{ flexGrow: 1, minHeight: '130px' }}>
        <img src={card.photo_url} alt={card.name} className="card-image" style={{ objectFit: 'cover' }} />
      </div>

      {/* Card footer */}
      <div style={{
        padding: '0.7rem 0.8rem',
        background: 'linear-gradient(to bottom, rgba(5,12,22,0.95), rgba(8,16,28,1))',
        borderTop: '1px solid rgba(255,215,0,0.15)',
        flexShrink: 0,
        position: 'relative',
        zIndex: 2,
      }}>
        <h3 style={{
          textAlign: 'center', marginBottom: '0.5rem',
          fontSize: '0.9rem', fontWeight: 800,
          color: 'var(--text)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          letterSpacing: '0.5px',
        }}>
          {card.name}
        </h3>

        {/* Stats row */}
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '0.35rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--secondary)', textShadow: '0 0 8px var(--glow-secondary)' }}>
              {card.attack}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>ATK</div>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,215,0,0.15)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--primary)', textShadow: '0 0 8px var(--glow-primary)' }}>
              {card.defense}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>DEF</div>
          </div>
        </div>

        {/* Effect badge */}
        {card.effect && card.effect !== 'none' && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(155,93,229,0.2), rgba(155,93,229,0.08))',
            border: '1px solid rgba(155,93,229,0.4)',
            padding: '0.2rem 0.4rem', borderRadius: '6px',
            color: '#c084fc', fontSize: '0.65rem', textAlign: 'center', fontWeight: 700,
          }}>
            {
              card.effect === 'hack_3'            ? '⚠️ Hack (-3)' :
              card.effect === 'resurrect'         ? '♻️ Revive Muertes' :
              card.effect === 'steal'             ? '🫴 Roba Carta' :
              card.effect === 'mutual_destruct'   ? '💥 Destrucción Mutua' :
              card.effect === 'reflect'           ? '🪞 Refleja Daño' :
              card.effect === 'half_deck'         ? '🗑️ 1/2 Mazo Rival' :
              card.effect === 'fusion_chimuelo_a' ? '🐉 Fusión: Parte A' :
              card.effect === 'fusion_chimuelo_b' ? '💀 Fusión: Parte B' : card.effect
            }
          </div>
        )}
      </div>
    </div>
  );
}

export default function GameClient({ cards }: { cards: Card[] }) {
  const [shuffling, setShuffling] = useState(true);

  const [playerHand, setPlayerHand] = useState<Card[]>([]);
  const [cpuHand, setCpuHand] = useState<Card[]>([]);

  const [playerGrave, setPlayerGrave] = useState<Card[]>([]);
  const [cpuGrave, setCpuGrave] = useState<Card[]>([]);

  const [playerActive, setPlayerActive] = useState<Card | null>(null);
  const [cpuActive, setCpuActive] = useState<Card | null>(null);

  const [playerDying, setPlayerDying] = useState(false);
  const [cpuDying, setCpuDying] = useState(false);
  const [playerImpact, setPlayerImpact] = useState(false);
  const [cpuImpact, setCpuImpact] = useState(false);
  const [isFighting, setIsFighting] = useState(false);
  const [fusingPlayer, setFusingPlayer] = useState(false);
  const [fusingCpu,    setFusingCpu]    = useState(false);

  const [winner, setWinner] = useState<'player' | 'cpu' | null>(null);

  /* ── FUSION: detect when both chimuelo parts are in the same hand ── */
  const EVOLVED_CARD = (photoUrl: string): Card => ({
    id: -999,
    name: 'Chimuelo Evolucionado',
    attack: 1000,
    defense: 500,
    effect: 'fusion_evolved',
    photo_url: photoUrl,
  });

  useEffect(() => {
    if (shuffling) return;

    const checkFusion = (hand: Card[], setHand: typeof setPlayerHand, setFusing: typeof setFusingPlayer) => {
      const idxA = hand.findIndex(c => c.effect === 'fusion_chimuelo_a');
      const idxB = hand.findIndex(c => c.effect === 'fusion_chimuelo_b');
      if (idxA === -1 || idxB === -1) return;

      // Both parts found — fuse!
      const photoUrl = hand[idxA].photo_url; // use Part A image
      setFusing(true);
      setTimeout(() => {
        setHand(prev => {
          const next = prev.filter(c => c.effect !== 'fusion_chimuelo_a' && c.effect !== 'fusion_chimuelo_b');
          return [...next, EVOLVED_CARD(photoUrl)];
        });
        setFusing(false);
      }, 1200);
    };

    checkFusion(playerHand, setPlayerHand, setFusingPlayer);
    checkFusion(cpuHand,    setCpuHand,    setFusingCpu);
  }, [playerHand, cpuHand, shuffling]);

  const initGame = () => {
    // Restart music from beginning on every new game
    window.dispatchEvent(new Event('restartMusic'));

    const shuffled = [...cards.map(c => ({ ...c }))];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const half = Math.ceil(shuffled.length / 2);
    setPlayerHand(shuffled.slice(0, half));
    setCpuHand(shuffled.slice(half));
    setPlayerGrave([]);
    setCpuGrave([]);
    setPlayerActive(null);
    setCpuActive(null);
    setWinner(null);
    setShuffling(true);
    setTimeout(() => setShuffling(false), 3000);
  };

  useEffect(() => {
    if (cards.length >= 5) initGame();
  }, [cards]);

  useEffect(() => {
    if (!shuffling && !winner && !cpuActive && cpuHand.length > 0) {
      const randomIndex = Math.floor(Math.random() * cpuHand.length);
      const chosen = cpuHand[randomIndex];
      setCpuActive(chosen);
      setCpuHand(prev => prev.filter((_, i) => i !== randomIndex));
    }
    checkWinner();
  }, [shuffling, winner, cpuActive, cpuHand, playerActive, playerHand]);

  const checkWinner = () => {
    if (!shuffling) {
      if (playerHand.length === 0 && !playerActive && (cpuHand.length > 0 || cpuActive)) setWinner('cpu');
      else if (cpuHand.length === 0 && !cpuActive && (playerHand.length > 0 || playerActive)) setWinner('player');
    }
  };

  const playCard = (index: number) => {
    if (playerActive || fusingPlayer) return;
    const chosen = playerHand[index];
    setPlayerActive(chosen);
    setPlayerHand(prev => prev.filter((_, i) => i !== index));
  };

  const fight = () => {
    if (!playerActive || !cpuActive || isFighting) return;
    setIsFighting(true);

    const pCard = playerActive;
    const cCard = cpuActive;

    let effectivePlayerAttack = pCard.attack;
    let effectiveCpuAttack = cCard.attack;

    if (pCard.effect === 'mutual_destruct') effectiveCpuAttack = 0;
    if (cCard.effect === 'mutual_destruct') effectivePlayerAttack = 0;
    if (pCard.effect === 'reflect') effectivePlayerAttack = cCard.attack;
    if (cCard.effect === 'reflect') effectiveCpuAttack = pCard.attack;

    let stolenByPlayer = false;
    let stolenByCpu = false;

    if (pCard.effect === 'steal') { stolenByPlayer = true; effectiveCpuAttack = 0; }
    if (cCard.effect === 'steal') { stolenByCpu = true; effectivePlayerAttack = 0; }

    setPlayerImpact(true);
    setCpuImpact(true);

    setTimeout(() => {
      setPlayerImpact(false);
      setCpuImpact(false);

      const newPlayerDef = pCard.defense - effectiveCpuAttack;
      const newCpuDef = cCard.defense - effectivePlayerAttack;

      let pResult: Card | null = { ...pCard, defense: newPlayerDef };
      let cResult: Card | null = { ...cCard, defense: newCpuDef };

      let pDead = newPlayerDef <= 0;
      let cDead = newCpuDef <= 0;

      if (pCard.effect !== 'none') pDead = true;
      if (cCard.effect !== 'none') cDead = true;

      if (pDead) pResult = null;
      if (cDead) cResult = null;

      if (!pDead && !stolenByCpu) setPlayerActive(pResult);
      if (!cDead && !stolenByPlayer) setCpuActive(cResult);

      if (pDead || stolenByCpu) setPlayerDying(true);
      if (cDead || stolenByPlayer) setCpuDying(true);

      setTimeout(() => {
        if (pDead || stolenByCpu) {
          setPlayerActive(null);
          setPlayerDying(false);
          if (!stolenByCpu) setPlayerGrave(prev => [...prev, pCard]);
        }
        if (cDead || stolenByPlayer) {
          setCpuActive(null);
          setCpuDying(false);
          if (!stolenByPlayer) setCpuGrave(prev => [...prev, cCard]);
        }

        let nextPlayerHand = [...playerHand];
        let nextCpuHand = [...cpuHand];

        // hack_3: las cartas eliminadas van al cementerio del rival
        if (pCard.effect === 'hack_3') {
          const removed = nextCpuHand.slice(Math.max(0, nextCpuHand.length - 3));
          nextCpuHand = nextCpuHand.slice(0, Math.max(0, nextCpuHand.length - 3));
          setCpuGrave(prev => [...prev, ...removed]);
        }
        if (cCard.effect === 'hack_3') {
          const removed = nextPlayerHand.slice(Math.max(0, nextPlayerHand.length - 3));
          nextPlayerHand = nextPlayerHand.slice(0, Math.max(0, nextPlayerHand.length - 3));
          setPlayerGrave(prev => [...prev, ...removed]);
        }

        // half_deck: las cartas eliminadas van al cementerio del rival
        // (así el resurrect puede recuperarlas — es justo)
        if (pCard.effect === 'half_deck') {
          const keep = Math.ceil(nextCpuHand.length / 2);
          const removed = nextCpuHand.slice(keep);
          nextCpuHand = nextCpuHand.slice(0, keep);
          setCpuGrave(prev => [...prev, ...removed]);
        }
        if (cCard.effect === 'half_deck') {
          const keep = Math.ceil(nextPlayerHand.length / 2);
          const removed = nextPlayerHand.slice(keep);
          nextPlayerHand = nextPlayerHand.slice(0, keep);
          setPlayerGrave(prev => [...prev, ...removed]);
        }

        if (stolenByPlayer) nextPlayerHand.push({ ...cCard, effect: 'none' });
        if (stolenByCpu) nextCpuHand.push({ ...pCard, effect: 'none' });

        if (pCard.effect === 'resurrect') { nextPlayerHand = [...nextPlayerHand, ...playerGrave]; setPlayerGrave([]); }
        if (cCard.effect === 'resurrect') { nextCpuHand = [...nextCpuHand, ...cpuGrave]; setCpuGrave([]); }

        setPlayerHand(nextPlayerHand);
        setCpuHand(nextCpuHand);
        setIsFighting(false);
      }, 600);
    }, 400);
  };

  /* ── Not enough cards ── */
  if (cards.length < 5) {
    return (
      <main className="page-container justify-center text-center">
        <div className="glass-panel p-8 max-w-md w-full">
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--secondary)' }}>¡Faltan Cartas!</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
            Necesitas al menos 5 cartas para jugar. Actualmente tienes {cards.length}.
          </p>
          <Link href="/manage" className="btn">Ir a Administrar</Link>
        </div>
      </main>
    );
  }

  /* ── Shuffling screen ── */
  if (shuffling) {
    return (
      <main className="page-container justify-center text-center">
        <h2 style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: '2rem', marginBottom: '3rem',
          color: 'var(--accent)',
          animation: 'pulse-glow 1.8s infinite alternate',
        }}>
          ¡Barajeando el Mazo!
        </h2>
        <div className="deck-container">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="shuffle-card"
              style={{ animation: `cardShuffle 1.5s infinite ease-in-out`, animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </div>
        <p style={{ marginTop: '3rem', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
          Preparando la batalla...
        </p>
      </main>
    );
  }

  /* ── Winner screen ── */
  if (winner) {
    return (
      <main className="page-container justify-center text-center">
        <div className="glass-panel p-8 max-w-2xl w-full flex flex-col items-center gap-8">
          {winner === 'player' ? (
            <>
              <div style={{ fontSize: '5rem' }}>🏆</div>
              <h1
                className="anim-epic-win"
                style={{ fontSize: '4.5rem', fontFamily: "'Cinzel Decorative', serif" }}
              >
                ¡VICTORIA!
              </h1>
              <p style={{ fontSize: '1.3rem', color: 'var(--primary)' }}>
                Has destruido todas las cartas del rival.
              </p>
            </>
          ) : (
            <>
              <div style={{ fontSize: '5rem' }}>💀</div>
              <h1 style={{
                fontSize: '3.5rem',
                fontFamily: "'Cinzel Decorative', serif",
                color: 'var(--secondary)',
                textShadow: '0 0 30px var(--glow-secondary)',
              }}>
                DERROTA
              </h1>
              <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)' }}>
                Tus cartas han sido eliminadas.
              </p>
            </>
          )}
          <div className="flex gap-4 mt-4">
            <button onClick={initGame} className="btn">Volver a jugar</button>
            <Link href="/" className="btn btn-secondary">Volver al menú</Link>
          </div>
        </div>
      </main>
    );
  }

  /* ── Main game ── */
  return (
    <main style={{
      padding: '1.5rem',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.2rem',
    }}>

      {/* CPU Hand */}
      <div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
          marginBottom: '0.75rem',
        }}>
          <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, transparent, rgba(255,71,87,0.4))' }} />
          <h2 style={{ fontSize: '0.95rem', color: fusingCpu ? 'var(--accent)' : 'var(--secondary)', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', whiteSpace: 'nowrap', transition: 'color 0.3s ease' }}>
            {fusingCpu ? '⚡ FUSIÓN RIVAL ⚡' : `💀 Oponente — ${cpuHand.length} cartas`}
          </h2>
          <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to left, transparent, rgba(255,71,87,0.4))' }} />
        </div>
        <div className="flex justify-center gap-4 flex-wrap" style={{ transform: 'scale(0.76)', transformOrigin: 'top center' }}>
          {cpuHand.map((_, i) => (
            <div key={i} className="anim-wobble" style={{ animationDelay: `${i * 0.3}s` }}>
              <CardView faceDown={true} />
            </div>
          ))}
        </div>
      </div>

      {/* Battle Arena */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(160deg, rgba(5,12,25,0.9) 0%, rgba(8,18,32,0.85) 100%)',
        border: '1px solid rgba(255,215,0,0.12)',
        borderRadius: '24px',
        padding: '2.5rem',
        boxShadow: 'inset 0 0 60px rgba(0,200,150,0.04), 0 0 40px rgba(0,0,0,0.6)',
        maxWidth: '1000px',
        width: '100%',
        alignSelf: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Arena decorative corner accents */}
        <div style={{ position: 'absolute', top: 16, left: 16, width: 40, height: 40, borderTop: '2px solid rgba(255,215,0,0.25)', borderLeft: '2px solid rgba(255,215,0,0.25)', borderRadius: '4px 0 0 0' }} />
        <div style={{ position: 'absolute', top: 16, right: 16, width: 40, height: 40, borderTop: '2px solid rgba(255,215,0,0.25)', borderRight: '2px solid rgba(255,215,0,0.25)', borderRadius: '0 4px 0 0' }} />
        <div style={{ position: 'absolute', bottom: 16, left: 16, width: 40, height: 40, borderBottom: '2px solid rgba(255,215,0,0.25)', borderLeft: '2px solid rgba(255,215,0,0.25)', borderRadius: '0 0 0 4px' }} />
        <div style={{ position: 'absolute', bottom: 16, right: 16, width: 40, height: 40, borderBottom: '2px solid rgba(255,215,0,0.25)', borderRight: '2px solid rgba(255,215,0,0.25)', borderRadius: '0 0 4px 0' }} />

        <h2 style={{
          marginBottom: '2rem',
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: '1rem',
          letterSpacing: '4px',
          color: 'rgba(255,215,0,0.4)',
          textTransform: 'uppercase',
        }}>
          ⚔ Arena de Batalla ⚔
        </h2>

        <div className="flex items-center gap-12 w-full justify-center">
          {/* Player card slot */}
          <div className={`flex flex-col items-center gap-4 ${playerDying ? 'anim-explode' : playerImpact ? 'anim-impact' : ''}`}>
            <span style={{
              color: 'var(--primary)', fontWeight: 800, fontSize: '0.75rem',
              letterSpacing: '2px', textTransform: 'uppercase',
              textShadow: '0 0 10px var(--glow-primary)',
            }}>▲ TU CARTA</span>
            <div style={{
              transform: playerActive && !playerDying && !playerImpact ? 'translateY(-8px)' : 'none',
              transition: 'transform 0.4s ease',
              filter: playerActive ? 'drop-shadow(0 0 15px rgba(0,200,150,0.4))' : 'none',
            }}>
              <CardView card={playerActive} />
            </div>
          </div>

          {/* Fight button / status */}
          <div className="flex flex-col items-center gap-4">
            {playerActive && cpuActive && !playerDying && !cpuDying ? (
              <button
                className="btn anim-pulse"
                style={{
                  fontSize: '1.3rem', padding: '18px 36px',
                  background: 'linear-gradient(135deg, #ff1744, #ff6d00)',
                  color: 'white',
                  fontFamily: "'Cinzel Decorative', serif",
                  letterSpacing: '1px',
                  boxShadow: '0 0 30px rgba(255,23,68,0.5)',
                }}
                onClick={fight}
                disabled={isFighting}
              >
                ⚔ PELEAR
              </button>
            ) : (
              <div style={{
                color: 'var(--text-muted)', fontSize: '1rem',
                textAlign: 'center', maxWidth: '180px',
                lineHeight: 1.6,
              }}>
                {!playerActive ? '← Selecciona una carta de tu mazo' : '⏳ Esperando al rival...'}
              </div>
            )}

            {/* Graveyard counts */}
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>⚰ Tú: {playerGrave.length}</span>
              <span>⚰ CPU: {cpuGrave.length}</span>
            </div>
          </div>

          {/* CPU card slot */}
          <div className={`flex flex-col items-center gap-4 ${cpuDying ? 'anim-explode' : cpuImpact ? 'anim-impact' : ''}`}>
            <span style={{
              color: 'var(--secondary)', fontWeight: 800, fontSize: '0.75rem',
              letterSpacing: '2px', textTransform: 'uppercase',
              textShadow: '0 0 10px var(--glow-secondary)',
            }}>CARTA RIVAL ▼</span>
            <div style={{
              transform: cpuActive && !cpuDying && !cpuImpact ? 'translateY(8px)' : 'none',
              transition: 'transform 0.4s ease',
              filter: cpuActive ? 'drop-shadow(0 0 15px rgba(255,71,87,0.4))' : 'none',
            }}>
              <CardView card={cpuActive} />
            </div>
          </div>
        </div>
      </div>

      {/* Player Hand */}
      <div style={{ position: 'relative' }}>
        {fusingPlayer && (
          <div className="anim-fusion-banner">⚡ FUSIÓN ⚡</div>
        )}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
          marginBottom: '0.75rem',
        }}>
          <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, transparent, rgba(0,200,150,0.4))' }} />
          <h2 style={{ fontSize: '0.95rem', color: fusingPlayer ? 'var(--accent)' : 'var(--primary)', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', whiteSpace: 'nowrap', transition: 'color 0.3s ease' }}>
            {fusingPlayer ? '⚡ Fusionando...' : `🃏 Tu Mazo — ${playerHand.length} cartas${!playerActive ? ' (click para usar)' : ''}`}
          </h2>
          <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to left, transparent, rgba(0,200,150,0.4))' }} />
        </div>
        <div className="flex justify-center gap-4 flex-wrap" style={{ transform: 'scale(0.76)', transformOrigin: 'bottom center' }}>
          {playerHand.map((card, i) => {
            const isFusing = fusingPlayer && (
              card.effect === 'fusion_chimuelo_a' || card.effect === 'fusion_chimuelo_b'
            );
            return (
              <div
                key={i}
                className={isFusing ? 'anim-fusion-card' : 'anim-wobble'}
                style={{
                  animationDelay: isFusing ? '0s' : `${i * 0.3}s`,
                  transition: 'transform 0.2s ease, opacity 0.3s ease',
                  cursor: !playerActive && !fusingPlayer ? 'pointer' : 'not-allowed',
                  opacity: isFusing ? 1 : (playerActive || fusingPlayer) ? 0.45 : 1,
                }}
              >
                <CardView card={card} onClick={!isFusing ? () => playCard(i) : undefined} />
              </div>
            );
          })}
        </div>
      </div>

    </main>
  );
}
