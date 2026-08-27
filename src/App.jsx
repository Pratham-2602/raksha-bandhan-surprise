import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import WelcomeScreen from './components/WelcomeScreen';
import SurpriseQuestion from './components/SurpriseQuestion';
import GiftSelection from './components/GiftSelection';
import RakhiGreeting from './components/RakhiGreeting';
import Memories from './components/Memories';
import SisterAward from './components/SisterAward';
import YouAreMy from './components/YouAreMy';
import Letter from './components/Letter';
import FinalSurprise from './components/FinalSurprise';
import { sisterData } from './data/sisterData';
import './App.css';

export default function App() {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [openedGifts, setOpenedGifts] = useState([]);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  
  const audioRef = useRef(null);
  const synthTimerRef = useRef(null);
  const audioCtxRef = useRef(null);

  // Web Audio Synth Fallback (creates a gentle, warm melody if local mp3 is absent/blocked)
  const playSynthMelody = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Gentle Indian/Ambient scale notes (Hz)
      const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C4, D4, E4, G4, A4, C5
      let index = 0;

      const scheduleNote = () => {
        if (!audioCtxRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[index % notes.length];
        
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.25);

        index++;
      };

      scheduleNote();
      synthTimerRef.current = setInterval(scheduleNote, 800);
    } catch (e) {
      console.log('Audio synth error:', e);
    }
  };

  const stopSynthMelody = () => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.suspend();
    }
  };

  const toggleMusic = () => {
    if (isPlayingMusic) {
      if (audioRef.current) audioRef.current.pause();
      stopSynthMelody();
      setIsPlayingMusic(false);
    } else {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlayingMusic(true);
        }).catch(() => {
          // If HTML5 audio fails, use synth fallback
          playSynthMelody();
          setIsPlayingMusic(true);
        });
      } else {
        playSynthMelody();
        setIsPlayingMusic(true);
      }
    }
  };

  useEffect(() => {
    return () => stopSynthMelody();
  }, []);

  const handleGiftClick = (giftId) => {
    if (giftId !== 'youAreMy' && !openedGifts.includes(giftId)) {
      setOpenedGifts((prev) => [...prev, giftId]);
    }
    setCurrentStep(giftId);
  };

  // Progress Bar Steps Mapping
  const progressMap = {
    question: 0,
    gifts: 1,
    greeting: 1,
    memories: 1,
    award: 1,
    youAreMy: 2,
    letter: 3,
    final: 4
  };

  const currentProgress = progressMap[currentStep] ?? 0;

  return (
    <div className="scrapbook-app">
      <audio 
        ref={audioRef} 
        src={sisterData.musicUrl} 
        loop 
        onError={() => {
          console.log('Audio file not found, will use synth fallback.');
        }}
      />

      {/* Floating Music Control Button */}
      <button 
        className="music-toggle" 
        onClick={toggleMusic}
        title={isPlayingMusic ? "Mute Music" : "Play Music"}
        aria-label="Toggle Background Music"
      >
        {isPlayingMusic ? (
          <Volume2 size={22} color="var(--accent-red)" />
        ) : (
          <VolumeX size={22} color="var(--subtext-brown)" />
        )}
      </button>

      {/* Top Scrapbook Progress Indicator */}
      {currentStep !== 'welcome' && (
        <div className="scrapbook-progress">
          <span className={`progress-step ${currentProgress >= 0 ? 'active' : ''}`}>❤️</span>
          <span className="progress-line">──</span>
          <span className={`progress-step ${currentProgress >= 1 ? 'active' : ''}`}>🎁</span>
          <span className="progress-line">──</span>
          <span className={`progress-step ${currentProgress >= 2 ? 'active' : ''}`}>✨</span>
          <span className="progress-line">──</span>
          <span className={`progress-step ${currentProgress >= 3 ? 'active' : ''}`}>🏆</span>
          <span className="progress-line">──</span>
          <span className={`progress-step ${currentProgress >= 4 ? 'active' : ''}`}>💌</span>
        </div>
      )}

      {/* Background Floating Hearts */}
      <span className="floating-heart" style={{ left: '8%', animationDelay: '0s' }}>❤️</span>
      <span className="floating-heart" style={{ left: '88%', animationDelay: '2.5s' }}>🌸</span>
      <span className="floating-heart" style={{ left: '48%', animationDelay: '1.2s' }}>✨</span>
      <span className="floating-heart" style={{ left: '25%', animationDelay: '3.8s' }}>💖</span>
      <span className="floating-heart" style={{ left: '72%', animationDelay: '4.5s' }}>🪢</span>

      {/* Step Components */}
      {currentStep === 'welcome' && (
        <WelcomeScreen onComplete={() => setCurrentStep('question')} />
      )}

      {currentStep === 'question' && (
        <SurpriseQuestion onYes={() => setCurrentStep('gifts')} />
      )}

      {currentStep === 'gifts' && (
        <GiftSelection 
          openedGifts={openedGifts} 
          onSelectGift={handleGiftClick} 
        />
      )}

      {currentStep === 'greeting' && (
        <RakhiGreeting onBack={() => setCurrentStep('gifts')} />
      )}

      {currentStep === 'memories' && (
        <Memories onBack={() => setCurrentStep('gifts')} />
      )}

      {currentStep === 'award' && (
        <SisterAward onBack={() => setCurrentStep('gifts')} />
      )}

      {currentStep === 'youAreMy' && (
        <YouAreMy onNext={() => setCurrentStep('letter')} />
      )}

      {currentStep === 'letter' && (
        <Letter onNext={() => setCurrentStep('final')} />
      )}

      {currentStep === 'final' && (
        <FinalSurprise onRestart={() => {
          setOpenedGifts([]);
          setCurrentStep('question');
        }} />
      )}
    </div>
  );
}