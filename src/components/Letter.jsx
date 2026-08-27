import React from 'react';
import { sisterData } from '../data/sisterData';

export default function Letter({ onNext }) {
  const { letter, brotherName, sisterName } = sisterData;

  return (
    <div className="scrapbook-card" style={{ textAlign: 'left', padding: '32px 24px' }}>
      <div className="tape"></div>

      {/* Floral accent corners */}
      <span style={{ position: 'absolute', top: 12, left: 16, fontSize: '1.2rem', opacity: 0.7 }}>🌸</span>
      <span style={{ position: 'absolute', top: 12, right: 16, fontSize: '1.2rem', opacity: 0.7 }}>🌸</span>

      <h2 className="handwritten-heading" style={{ textAlign: 'center', marginBottom: 16 }}>
        {letter.heading}
      </h2>

      <div style={{
        fontFamily: 'var(--font-clean-hand)',
        fontSize: '1.25rem',
        lineHeight: '1.5',
        color: 'var(--text-brown)',
        background: '#FFFDF8',
        border: '1px dashed #E5D5C5',
        borderRadius: 12,
        padding: '18px 16px',
        boxShadow: 'inset 0 0 10px rgba(0,0,0,0.02)'
      }}>
        {letter.body.map((para, i) => (
          <p key={i} style={{ 
            marginBottom: 12,
            animation: `popIn 0.4s ease-out forwards ${i * 0.2}s`,
            opacity: 0
          }}>
            {para.replace('[Sister\'s Name]', sisterName)}
          </p>
        ))}
        
        <div style={{ marginTop: 22, textAlign: 'right' }}>
          <p style={{ fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--subtext-brown)' }}>
            {letter.signOff}
          </p>
          <p style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: '2rem', 
            color: 'var(--deep-red)',
            margin: 0
          }}>
            {brotherName} ✍️❤️
          </p>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 22 }}>
        <button className="sticker-btn" onClick={onNext} style={{ width: '100%', padding: '14px' }}>
          Final Message ✨
        </button>
      </div>
    </div>
  );
}