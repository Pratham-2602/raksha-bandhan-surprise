import React from 'react';
import confetti from 'canvas-confetti';
import { sisterData } from '../data/sisterData';

export default function GiftSelection({ onSelectGift, openedGifts }) {
  const gifts = sisterData.giftSelection.gifts;

  const handleGiftClick = (giftId) => {
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 }
    });
    onSelectGift(giftId);
  };

  return (
    <div className="scrapbook-card">
      <div className="checkered-tape"></div>
      <h2 className="handwritten-heading">{sisterData.giftSelection.title}</h2>
      <p className="handwritten-sub">{sisterData.giftSelection.subtitle}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, margin: '22px 0' }}>
        {gifts.map((gift) => {
          const isOpened = openedGifts.includes(gift.id);
          return (
            <div
              key={gift.id}
              onClick={() => handleGiftClick(gift.id)}
              style={{
                background: isOpened ? '#FFF8EE' : '#FFFFFF',
                border: isOpened ? '2px dashed var(--warm-orange)' : '2px solid var(--border-color)',
                borderRadius: 16,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                cursor: 'pointer',
                boxShadow: isOpened ? '0 2px 4px rgba(0,0,0,0.04)' : '0 5px 0px var(--border-color)',
                transform: isOpened ? 'scale(0.98)' : 'scale(1)',
                transition: 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              onMouseEnter={(e) => {
                if (!isOpened) e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
              }}
              onMouseLeave={(e) => {
                if (!isOpened) e.currentTarget.style.transform = 'translateY(0) scale(1)';
              }}
            >
              <div style={{
                fontSize: '2.2rem',
                animation: !isOpened ? 'popIn 1s infinite alternate' : 'none'
              }}>
                {gift.emoji}
              </div>
              <div style={{ textAlign: 'left', flex: 1 }}>
                <h4 style={{
                  fontFamily: 'var(--font-clean-hand)',
                  fontSize: '1.35rem',
                  margin: 0,
                  color: isOpened ? 'var(--deep-red)' : 'var(--text-brown)'
                }}>
                  {gift.title} {isOpened && <span style={{ color: '#2E7D32' }}>✓</span>}
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--subtext-brown)', margin: 0 }}>
                  {gift.subtitle}
                </p>
              </div>
              <span style={{ fontSize: '1.2rem', opacity: isOpened ? 0.5 : 1 }}>
                {isOpened ? '✨' : '👉'}
              </span>
            </div>
          );
        })}
      </div>

      {openedGifts.length >= 3 ? (
        <button 
          className="sticker-btn" 
          onClick={() => onSelectGift('youAreMy')}
          style={{ width: '100%', marginTop: 8, padding: '14px' }}
        >
          Proceed to Special Surprise ✨
        </button>
      ) : (
        <p style={{
          fontFamily: 'var(--font-clean-hand)',
          fontSize: '1.1rem',
          color: 'var(--warm-orange)'
        }}>
          Open all 3 gifts to unlock the final surprise! ({openedGifts.length}/3 opened)
        </p>
      )}
    </div>
  );
}