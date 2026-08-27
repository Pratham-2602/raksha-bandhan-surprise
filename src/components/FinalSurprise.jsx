import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sisterData } from '../data/sisterData';

export default function FinalSurprise({ onRestart }) {
  const { finalSurprise, sisterName, brotherName } = sisterData;

  useEffect(() => {
    // Launch continuous celebration confetti
    const end = Date.now() + 3.5 * 1000;
    const colors = ['#D7383B', '#E86A33', '#FFD93D', '#FFD8C9', '#8C1C1E'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  return (
    <div className="scrapbook-card" style={{ background: '#FFFDF9', padding: '36px 24px' }}>
      <div className="checkered-tape"></div>
      
      <div style={{ fontSize: '3.5rem', margin: '8px 0', animation: 'popIn 0.6s ease-out' }}>
        💖✨🪢✨🥰
      </div>

      <p style={{
        fontFamily: 'var(--font-clean-hand)',
        fontSize: '1.45rem',
        color: 'var(--subtext-brown)',
        marginTop: 12
      }}>
        "{finalSurprise.quote1}"
      </p>

      <h1 className="handwritten-heading" style={{
        fontSize: '2.5rem',
        margin: '16px 0',
        color: 'var(--accent-red)',
        lineHeight: 1.15
      }}>
        {finalSurprise.quote2}
      </h1>

      <h3 style={{
        fontFamily: 'var(--font-script)',
        fontSize: '2.2rem',
        color: 'var(--deep-red)',
        marginTop: 14
      }}>
        Happy Raksha Bandhan, {sisterName}! 🎉
      </h3>

      <div style={{
        marginTop: 28,
        paddingTop: 16,
        borderTop: '2px dashed var(--soft-peach)',
        fontSize: '0.95rem',
        fontFamily: 'var(--font-clean-hand)',
        color: 'var(--subtext-brown)'
      }}>
        {finalSurprise.footerText || `Made specially for you by ${brotherName} ❤️`}
      </div>

      <button className="sticker-btn sticker-btn-secondary" onClick={onRestart} style={{ marginTop: 22 }}>
        Replay Experience 🔄
      </button>
    </div>
  );
}