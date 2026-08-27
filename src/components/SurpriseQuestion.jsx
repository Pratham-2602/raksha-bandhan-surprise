import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sisterData } from '../data/sisterData';

export default function SurpriseQuestion({ onYes }) {
  const [hasDeclined, setHasDeclined] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const { questionScreen } = sisterData;

  const handleYes = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onYes();
  };

  const dodgeNoBtn = () => {
    const randomX = (Math.random() - 0.5) * 120;
    const randomY = (Math.random() - 0.5) * 60;
    setNoPos({ x: randomX, y: randomY });
  };

  return (
    <div className="scrapbook-card">
      <div className="tape"></div>
      
      <span style={{ 
        background: 'var(--soft-peach)', 
        color: 'var(--deep-red)', 
        padding: '5px 14px', 
        borderRadius: 20, 
        fontSize: '0.85rem',
        fontWeight: 'bold',
        display: 'inline-block',
        marginBottom: 16,
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid var(--soft-peach)'
      }}>
        {questionScreen.badge}
      </span>

      {!hasDeclined ? (
        <div style={{ animation: 'popIn 0.3s ease-out' }}>
          <h1 className="handwritten-heading">{questionScreen.title}</h1>
          <p className="handwritten-sub">{questionScreen.subTitle}</p>

          <div style={{ 
            marginTop: 28, 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: 16,
            minHeight: 60 
          }}>
            <button 
              className="sticker-btn" 
              onClick={handleYes}
              style={{ padding: '14px 32px', fontSize: '1.4rem' }}
            >
              {questionScreen.yesBtn}
            </button>

            <button 
              className="sticker-btn sticker-btn-secondary" 
              onClick={() => setHasDeclined(true)}
              onMouseEnter={dodgeNoBtn}
              onTouchStart={dodgeNoBtn}
              style={{
                transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                transition: 'transform 0.15s ease'
              }}
            >
              {questionScreen.noBtn}
            </button>
          </div>
        </div>
      ) : (
        <div style={{ animation: 'popIn 0.4s ease-out', padding: '10px 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: 8 }}>😭💔</div>
          <h1 className="handwritten-heading" style={{ color: 'var(--accent-red)', fontSize: '2.4rem' }}>
            {questionScreen.angryResponse}
          </h1>
          <p className="handwritten-sub" style={{ marginBottom: 20 }}>
            {questionScreen.angrySubtext}
          </p>
          <button 
            className="sticker-btn" 
            onClick={() => {
              setHasDeclined(false);
              setNoPos({ x: 0, y: 0 });
            }}
          >
            {questionScreen.tryAgainBtn}
          </button>
        </div>
      )}
    </div>
  );
}