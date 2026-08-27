import React from 'react';
import { sisterData } from '../data/sisterData';

export default function YouAreMy({ onNext }) {
  const { youAreMy, sisterName } = sisterData;

  return (
    <div className="scrapbook-card">
      <div className="checkered-tape"></div>
      <span style={{ fontSize: '2.5rem' }}>👸✨</span>
      <h2 className="handwritten-heading">{sisterName}, YOU ARE...</h2>
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        margin: '18px 0',
        maxHeight: '340px',
        overflowY: 'auto',
        paddingRight: 4
      }}>
        {youAreMy.map((item, index) => (
          <div
            key={index}
            style={{
              background: '#FFFFFF',
              border: '2px dashed var(--warm-orange)',
              borderRadius: 25,
              padding: '10px 18px',
              fontFamily: 'var(--font-clean-hand)',
              fontSize: '1.25rem',
              color: 'var(--border-color)',
              boxShadow: '0 3px 6px rgba(0,0,0,0.04)',
              animation: `popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards ${item.delay || '0s'}`,
              opacity: 0
            }}
          >
            {item.text}
          </div>
        ))}
      </div>

      <p style={{
        fontFamily: 'var(--font-clean-hand)',
        fontSize: '1.2rem',
        color: 'var(--warm-orange)',
        marginBottom: 14
      }}>
        And so much more... 🥹💖
      </p>

      <button className="sticker-btn" onClick={onNext} style={{ width: '100%', padding: '14px' }}>
        One Last Surprise ❤️
      </button>
    </div>
  );
}