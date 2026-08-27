import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sisterData } from '../data/sisterData';

export default function SisterAward({ onBack }) {
  const { award, sisterName, brotherName } = sisterData;

  useEffect(() => {
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.55 }
    });
  }, []);

  return (
    <div className="scrapbook-card">
      <div className="tape"></div>
      
      <div className="award-border">
        <div style={{ fontSize: '3rem', marginBottom: 4 }}>🏅✨</div>
        <p style={{ letterSpacing: 2, fontSize: '0.85rem', color: 'var(--warm-orange)', fontWeight: 700 }}>
          {award.title}
        </p>
        <h2 className="handwritten-heading" style={{ fontSize: '2.1rem', margin: '6px 0' }}>
          {award.awardName}
        </h2>
        
        <p style={{ fontSize: '0.9rem', color: 'var(--subtext-brown)', margin: '6px 0' }}>
          Proudly & lovingly presented to:
        </p>
        
        <h3 style={{ 
          fontFamily: 'var(--font-script)', 
          fontSize: '2.6rem', 
          color: 'var(--deep-red)', 
          lineHeight: 1.1,
          margin: '8px 0'
        }}>
          {sisterName}
        </h3>

        <p style={{
          fontFamily: 'var(--font-clean-hand)',
          fontSize: '1.25rem',
          color: 'var(--text-brown)',
          marginTop: 10,
          lineHeight: 1.35
        }}>
          "{award.awardedTo}"
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 22,
          borderTop: '2px dashed #E5D5C5',
          paddingTop: 12
        }}>
          <div style={{ textAlign: 'left' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--subtext-brown)' }}>Awarded By:</span>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: 'var(--deep-red)' }}>
              {brotherName} ✍️
            </div>
          </div>
          
          <div style={{
            background: 'var(--accent-red)',
            color: '#FFFFFF',
            borderRadius: '50%',
            width: 58,
            height: 58,
            border: '2px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.65rem',
            textAlign: 'center',
            fontWeight: 'bold',
            lineHeight: 1.1,
            transform: 'rotate(-8deg)',
            boxShadow: '0 3px 6px rgba(0,0,0,0.15)'
          }}>
            {award.sealText || "BEST SISTER SEAL"}
          </div>
        </div>
      </div>

      <button className="sticker-btn" onClick={onBack} style={{ marginTop: 20 }}>
        Back to Gifts 🎁
      </button>
    </div>
  );
}