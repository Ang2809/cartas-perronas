'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const pathname = usePathname();

  /* ── Handle splash click → start music + fade out ── */
  const handleStart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.38;
    audio.currentTime = 0;
    audio.play()
      .then(() => setStarted(true))
      .catch(() => {});

    // Fade out the splash
    setFadingOut(true);
    setTimeout(() => setShowSplash(false), 800);
  };

  /* ── Restart music from 0 on menu (/) ── */
  useEffect(() => {
    if (pathname === '/') {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = 0;
      if (started && !muted) audio.play().catch(() => {});
    }
  }, [pathname]);

  /* ── Restart via event from GameClient ── */
  useEffect(() => {
    const onRestart = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = 0;
      if (started && !muted) audio.play().catch(() => {});
    };
    window.addEventListener('restartMusic', onRestart);
    return () => window.removeEventListener('restartMusic', onRestart);
  }, [started, muted]);

  /* ── Mute sync ── */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (muted) audio.pause();
    else if (started) audio.play().catch(() => {});
  }, [muted, started]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMuted(m => !m);
  };

  return (
    <>
      <audio ref={audioRef} src="/victory.mp3" loop preload="auto" />

      {/* ── Splash screen ── */}
      {showSplash && (
        <div
          onClick={handleStart}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#000',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            opacity: fadingOut ? 0 : 1,
            transition: fadingOut ? 'opacity 0.8s ease' : 'none',
          }}
        >
          <style>{`
            @keyframes pulse {
              0%, 100% { opacity: 0.65; transform: translateX(-50%) scale(1); }
              50%       { opacity: 1;    transform: translateX(-50%) scale(1.03); }
            }
          `}</style>

          {/* Centered text */}
          <div style={{
            position: 'absolute',
            bottom: '38%',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            animation: 'pulse 2s ease-in-out infinite',
            whiteSpace: 'nowrap',
          }}>
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '1rem',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.55)',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '0.6rem',
            }}>
              ¿Preparado para el mejor juego?
            </div>
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'rgba(255,215,0,0.6)',
              letterSpacing: '4px',
              textTransform: 'uppercase',
            }}>
              Haz clic en cualquier lugar para iniciar
            </div>
          </div>
        </div>
      )}

      {/* ── Tiny mute button (post-splash) ── */}
      {!showSplash && (
        <button
          onClick={toggleMute}
          title={muted ? 'Activar música' : 'Silenciar'}
          style={{
            position: 'fixed',
            bottom: '1.2rem',
            right: '1.2rem',
            zIndex: 9999,
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            border: '1px solid rgba(255,215,0,0.18)',
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(8px)',
            cursor: 'pointer',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.35,
            transition: 'opacity 0.25s ease',
            color: muted ? 'rgba(255,71,87,0.9)' : 'rgba(255,215,0,0.9)',
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = '1'; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = '0.35'; }}
        >
          {muted ? '🔇' : '🎵'}
        </button>
      )}
    </>
  );
}
