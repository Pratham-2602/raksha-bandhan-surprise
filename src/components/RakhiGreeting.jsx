import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sisterData } from '../data/sisterData';

export default function RakhiGreeting({ onBack }) {
  const [revealed, setRevealed] = useState(false);
  const { greeting } = sisterData;

  const handleReveal = () => {
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    setRevealed(true);
  };

  return (
    <div className="scrapbook-card">
      <div className="tape"></div>
      <div style={{ fontSize: '3rem', margin: '4px 0' }}>🪢✨🌸</div>
      <h2 className="handwritten-heading">{greeting.tag}</h2>
      <p className="handwritten-sub" style={{ marginBottom: 14 }}>{greeting.title}</p>

      {/* Polaroid taped photo */}
      <div className="polaroid" style={{ width: '85%', margin: '0 auto 20px', transform: 'rotate(-2deg)' }}>
        <div style={{
          position: 'absolute',
          top: -8,
          right: 20,
          width: 50,
          height: 18,
          background: 'rgba(255, 235, 204, 0.9)',
          border: '1px dashed #5C3D2E',
          transform: 'rotate(12deg)'
        }}></div>

        <img
          src={greeting.photo}
          alt="Sister"
          style={{
            width: '100%',
            maxHeight: 220,
            objectFit: 'contain',
            backgroundColor: '#FAF5EE',
            borderRadius: 4
          }}
          onError={(e) => {
            // SVG Fallback Frame if local image doesn't exist
            e.target.onerror = null;
            e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23FFE5D9"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="32">👸💖</text><text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23D7383B">Best Sister Ever</text></svg>';
          }}
        />
        <div className="polaroid-caption">{sisterData.sisterName} ❤️</div>
      </div>

      {!revealed ? (
        <button className="sticker-btn" onClick={handleReveal}>
          {greeting.openNoteBtn}
        </button>
      ) : (
        <div style={{ animation: 'popIn 0.4s ease-out', margin: '14px 0' }}>
          <div style={{
            background: '#FFFDF9',
            border: '2px dashed var(--warm-orange)',
            borderRadius: 14,
            padding: '16px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.04)'
          }}>
            <p style={{
              fontFamily: 'var(--font-clean-hand)',
              fontSize: '1.35rem',
              color: 'var(--text-brown)',
              lineHeight: '1.45'
            }}>
              "{greeting.shortMessage}"
            </p>
          </div>
          
          <p style={{
            fontFamily: 'var(--font-clean-hand)',
            fontSize: '1.1rem',
            color: 'var(--warm-orange)',
            marginTop: 12
          }}>
            {greeting.footer}
          </p>

          <button className="sticker-btn" onClick={onBack} style={{ marginTop: 16 }}>
            Back to Gifts 🎁
          </button>
        </div>
      )}
    </div>
  );
}