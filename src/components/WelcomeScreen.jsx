import React, { useEffect } from 'react';
import { sisterData } from '../data/sisterData';

export default function WelcomeScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="scrapbook-card" style={{ maxWidth: 360, padding: '48px 24px' }}>
      <div className="tape"></div>
      <div style={{
        fontSize: '4rem',
        marginBottom: 16,
        animation: 'popIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite alternate'
      }}>
        🎁✨🪢
      </div>
      <h2 className="handwritten-heading" style={{ fontSize: '2.2rem' }}>
        {sisterData.welcomeText}
      </h2>
      <p style={{
        fontFamily: 'var(--font-clean-hand)',
        fontSize: '1.3rem',
        color: 'var(--warm-orange)',
        marginTop: 10
      }}>
        {sisterData.welcomeSubtext}
      </p>
    </div>
  );
}