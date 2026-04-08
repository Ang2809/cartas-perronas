'use client';

import { useState } from 'react';
import { Card } from '@/lib/db';
import { addCard, editCard, deleteCard } from './actions';
import Link from 'next/link';

export default function ManagePage({ cards }: { cards: Card[] }) {
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  return (
    <main className="page-container" style={{ padding: '2rem' }}>
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="hero-title" style={{ fontSize: '3rem', margin: 0 }}>Base de Cartas</h1>
        <Link href="/" className="btn btn-secondary">Volver al Menú</Link>
      </div>

      <div className="glass-panel p-8 w-full max-w-4xl mb-8">
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', borderBottom: '1px solid var(--panel-border)', paddingBottom: '0.5rem' }}>
          {editingCard ? 'Editar Carta' : 'Añadir Nueva Carta'}
        </h2>
        
        <form action={editingCard ? editCard : addCard} onSubmit={() => setTimeout(() => setEditingCard(null), 100)} className="flex flex-col gap-4">
          {editingCard && <input type="hidden" name="id" value={editingCard.id} />}
          
          <div className="flex gap-4">
            <div className="form-group w-full">
              <label>Nombre de la Carta</label>
              <input type="text" name="name" required defaultValue={editingCard?.name || ''} placeholder="Ej: Dragón Infernal" />
            </div>
            <div className="form-group w-full">
              <label>URL de Foto</label>
              <input type="url" name="photo_url" required defaultValue={editingCard?.photo_url || ''} placeholder="https://..." />
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="form-group w-full">
              <label>Ataque</label>
              <input type="number" name="attack" required min="0" max="9999999" defaultValue={editingCard?.attack || ''} />
            </div>
            <div className="form-group w-full">
              <label>Defensa</label>
              <input type="number" name="defense" required min="0" max="9999999" defaultValue={editingCard?.defense || ''} />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="form-group w-full" style={{ gridColumn: 'span 2' }}>
              <label>Habilidad Especial / Efecto</label>
              <select name="effect" defaultValue={editingCard?.effect || 'none'} style={{ width: '100%', padding: '12px 16px', background: 'rgba(0, 0, 0, 0.2)', border: '1px solid var(--panel-border)', borderRadius: '12px', color: 'white', fontSize: '1rem', outline: 'none' }}>
                <option value="none">Normal (Sin efecto)</option>
                <option value="hack_3">El oponente pierde 3 cartas por un hackeo</option>
                <option value="resurrect">Todas tus cartas muertas se te regresan</option>
                <option value="steal">Le robas la carta a tu rival porque es tuya</option>
                <option value="mutual_destruct">El ataque enemigo no sirve (ambas cartas desaparecen)</option>
                <option value="reflect">Le haces el mismo daño a tu rival</option>
                <option value="half_deck">Desaparece la mitad de las cartas de tu oponente</option>
                <optgroup label="── Fusión ──">
                  <option value="fusion_chimuelo_a">🐉 Fusión: Chimuelo (Parte A)</option>
                  <option value="fusion_chimuelo_b">💀 Fusión: Chimuelo Muerto (Parte B)</option>
                </optgroup>
              </select>
            </div>
          </div>

          <div className="flex gap-4 mt-2">
            <button type="submit" className="btn">{editingCard ? 'Guardar Cambios' : 'Añadir Carta'}</button>
            {editingCard && (
              <button type="button" className="btn btn-secondary" onClick={() => setEditingCard(null)}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="cards-grid">
        {cards.map(card => (
          <div key={card.id} className="playing-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ textAlign: 'center', padding: '0.5rem', fontWeight: 900, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '2px solid #2a3143' }}>
              Cartas Perronas
            </div>
            <div className="card-image-wrapper" style={{ flexGrow: 1,aspectRatio: 'auto', minHeight: '180px' }}>
              <img src={card.photo_url} alt={card.name} className="card-image" />
            </div>
            <div className="card-content" style={{ padding: '1rem', background: 'rgba(0,0,0,0.4)' }}>
              <h3 className="card-name" style={{ textAlign: 'center', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>{card.name}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--secondary)' }}>Ataque:</span>
                  <span>{card.attack}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--accent)' }}>Defensa:</span>
                  <span>{card.defense}</span>
                </div>
              </div>
              {card.effect && card.effect !== 'none' && (
                <div style={{ marginTop: '0.8rem', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.85rem', color: '#ffea00', textAlign: 'center', fontWeight: 'bold' }}>
                  Efecto: {
                    card.effect === 'hack_3' ? 'Hack (-3 cartas)' : 
                    card.effect === 'resurrect' ? 'Revive cartas' :
                    card.effect === 'steal' ? 'Roba carta' :
                    card.effect === 'mutual_destruct' ? 'Anula y Destruye' :
                    card.effect === 'reflect' ? 'Refleja daño' :
                    card.effect === 'half_deck' ? 'Mitad del mazo' : card.effect
                  }
                </div>
              )}
              <div className="flex gap-4 mt-4">
                <button className="btn btn-secondary w-full" style={{ padding: '8px' }} onClick={() => setEditingCard(card)}>
                  Editar
                </button>
                <form action={deleteCard} className="w-full">
                  <input type="hidden" name="id" value={card.id} />
                  <button type="submit" className="btn w-full" style={{ padding: '8px', background: '#ff3e3e' }}>
                    Borrar
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
