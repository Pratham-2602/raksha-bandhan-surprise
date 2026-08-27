import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sisterData } from '../data/sisterData';

export default function Memories({ onBack }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const { memories } = sisterData;

  const handlePhotoClick = (mem) => {
    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.5 }
    });
    setSelectedPhoto(mem);
  };

  const getSvgFallback = (caption) => {
    const encodedCaption = encodeURIComponent(caption || 'Memory');
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="250" viewBox="0 0 300 250"><rect width="300" height="250" fill="%23FFE5D9"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40">📸✨</text><text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23D7383B">${encodedCaption}</text></svg>`;
  };

  return (
    <div className="scrapbook-card">
      <div className="checkered-tape"></div>
      <h2 className="handwritten-heading">Our Memories 📸</h2>
      <p className="handwritten-sub" style={{ marginBottom: 12 }}>Tap on any photo to view memory!</p>

      {/* Grid container with scroll for window resizing */}
      <div 
        className="memories-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          margin: '12px 0 16px',
          maxHeight: '52vh',
          overflowY: 'auto',
          padding: '6px 4px'
        }}
      >
        {memories.map((mem) => (
          <div
            key={mem.id}
            className="polaroid"
            style={{ 
              transform: `rotate(${mem.rotation || '0deg'})`, 
              cursor: 'pointer',
              padding: '6px'
            }}
            onClick={() => handlePhotoClick(mem)}
          >
            {/* Washi Tape Corner */}
            <div style={{
              position: 'absolute',
              top: -4,
              left: 10,
              width: 32,
              height: 12,
              background: 'rgba(255, 235, 204, 0.9)',
              border: '1px dashed #5C3D2E',
              transform: 'rotate(-8deg)',
              zIndex: 2
            }}></div>

            <img
              src={mem.image}
              alt={mem.caption}
              style={{
                height: 160,
                width: '100%',
                objectFit: 'contain',
                backgroundColor: '#FAF5EE',
                borderRadius: 4
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = getSvgFallback(mem.caption);
              }}
            />
            {/* Note: Captions below photos removed as per user request */}
          </div>
        ))}
      </div>

      <button className="sticker-btn" onClick={onBack} style={{ marginTop: 4 }}>
        Back to Gifts 🎁
      </button>

      {/* Modal Photo Lightbox */}
      {selectedPhoto && (
        <div className="modal-overlay" onClick={() => setSelectedPhoto(null)}>
          <div 
            className="polaroid" 
            style={{ maxWidth: 360, width: '92%', padding: '16px 16px 20px' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.caption}
              style={{ 
                height: 'auto',
                maxHeight: '60vh', 
                width: '100%', 
                objectFit: 'contain',
                backgroundColor: '#FAF5EE',
                borderRadius: 6
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = getSvgFallback(selectedPhoto.caption);
              }}
            />
            <div className="polaroid-caption" style={{ fontSize: '1.4rem', marginTop: 12 }}>
              {selectedPhoto.caption}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8 }}>
              <span>❤️</span><span>🌸</span><span>✨</span>
            </div>

            <button
              className="sticker-btn sticker-btn-secondary"
              onClick={() => setSelectedPhoto(null)}
              style={{ marginTop: 14, padding: '8px 24px', fontSize: '1.1rem' }}
            >
              Close ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}