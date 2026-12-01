import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    title: '2AM IN MANAUS PROD BY AUG',
    src: '/audio/2AM IN MANAUS PROD BY AUG.mp3'
  },
  {
    title: 'CALL THE PLUG PROD BY AUG',
    src: '/audio/CALL THE PLUG PROD BY AUG.mp3'
  },
  {
    title: 'CAOS PROD BY AUG',
    src: '/audio/CAOS PROD BY AUG.mp3'
  },
  {
    title: 'IM ON ONE PROD BY AUG',
    src: '/audio/IM ON ONE PROD BY AUG.mp3'
  },
  {
    title: 'MISSED CALLS PROD BY AUG',
    src: '/audio/MISSED CALLS PROD BY AUG.mp3'
  },
  {
    title: 'REAL1TY PROD BY AUG',
    src: '/audio/REAL1TY PROD BY AUG.mp3'
  },
  {
    title: 'MIDNIGHT PROD BY AUG',
    src: '/audio/ambient-music.mp3'
  }
];

const Player = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [progress, setProgress] = useState(0);
  const [spectrum, setSpectrum] = useState([25, 45, 30, 20]);
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  const isFirstRender = useRef(true);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const rafRef = useRef(null);

  // Synchronize isPlaying with ref for stable callbacks
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Volume & Mute control
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Track switching & playback management
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = encodeURI(TRACKS[currentTrackIndex].src);
    audio.load();

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (isPlayingRef.current) {
      setIsBuffering(true);
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsBuffering(false);
          })
          .catch(error => {
            console.log('Audio playback postponed or interrupted:', error);
            setIsBuffering(false);
          });
      }
    }
  }, [currentTrackIndex]);

  // Real-time Web Audio spectrum analyzer loop
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setSpectrum([22, 42, 28, 18]);
      return;
    }

    const analyser = analyserRef.current;
    const dataArray = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;

    const updateSpectrum = () => {
      if (analyser && dataArray) {
        analyser.getByteFrequencyData(dataArray);
        // Sample 4 frequency bands (bass -> highs) and normalize to 18%..100%
        const bands = [
          dataArray[1] || 0,
          dataArray[4] || 0,
          dataArray[8] || 0,
          dataArray[14] || 0
        ].map(val => Math.max(18, Math.min(100, Math.round((val / 255) * 100))));
        setSpectrum(bands);
      } else {
        const t = performance.now() / 160;
        setSpectrum([
          Math.round(45 + Math.sin(t) * 35),
          Math.round(55 + Math.cos(t * 1.3) * 35),
          Math.round(50 + Math.sin(t * 1.7 + 1) * 35),
          Math.round(40 + Math.cos(t * 1.1 + 2) * 30)
        ]);
      }
      rafRef.current = requestAnimationFrame(updateSpectrum);
    };

    rafRef.current = requestAnimationFrame(updateSpectrum);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const initAudioAnalyser = () => {
    const audio = audioRef.current;
    if (!audio || audioCtxRef.current) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      const source = ctx.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
    } catch (err) {
      console.log('Web Audio analyser fallback active:', err);
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    initAudioAnalyser();
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setIsBuffering(false);
    } else {
      setIsBuffering(true);
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsBuffering(false);
          })
          .catch(error => {
            console.log('Audio playback failed:', error);
            setIsBuffering(false);
          });
      }
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
    } else {
      setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      setProgress((audio.currentTime / audio.duration) * 100);
    }
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <>
      <audio
        ref={audioRef}
        onEnded={handleNext}
        onTimeUpdate={handleTimeUpdate}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        preload="auto"
      />

      {/* Floating Pill-Shaped Liquid Glass Player */}
      <div className="w-full max-w-[360px] sm:max-w-[400px] liquid-glass rounded-[22px] px-3 py-2.5 flex items-center gap-3 transition-all duration-300 relative overflow-hidden">
        {/* Subtle top specular reflection */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Left: Frosted Cover Tile with Dynamic Audio Spectrum */}
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-white/25 via-zinc-500/20 to-zinc-900/60 border border-white/15 shadow-inner flex items-center justify-center flex-shrink-0">
          <div className="flex items-end gap-[2.5px] h-4">
            {spectrum.map((heightPct, idx) => (
              <span
                key={idx}
                className={`w-[2.5px] rounded-full transition-[height,opacity] duration-75 ${
                  isPlaying ? 'bg-white/95 opacity-100' : 'bg-white/60 opacity-60'
                }`}
                style={{ height: `${heightPct}%` }}
              />
            ))}
          </div>
        </div>

        {/* Center: Track Info & Sleek Progress Bar (aligned to cover height) */}
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-white text-xs sm:text-[13px] font-semibold tracking-tight leading-tight truncate">
              {currentTrack.title.replace(' PROD BY AUG', '')}
            </p>
            <span className="text-[11px] text-zinc-500 font-mono tabular-nums leading-none flex-shrink-0">
              {currentTrackIndex + 1}/{TRACKS.length}
            </span>
          </div>
          <p className="text-zinc-400 text-[11px] leading-tight mt-0.5 truncate">
            {isBuffering ? 'Carregando...' : 'augrocky'}
          </p>
          {/* Thin Progress Line */}
          <div className="mt-1.5 h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-white/85 rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Right: Minimalist Controls */}
        <div className="flex items-center gap-0.5 flex-shrink-0 pr-0.5">
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-full hover:bg-white/10 active:scale-95 flex items-center justify-center transition-all text-white/90 hover:text-white cursor-pointer touch-manipulation"
            title={isPlaying ? 'Pausar' : 'Tocar'}
          >
            {isBuffering ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : isPlaying ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 5h3.5v14H7V5zm6.5 0H17v14h-3.5V5z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={handleNext}
            className="w-7 h-7 rounded-full hover:bg-white/10 active:scale-95 flex items-center justify-center transition-all text-zinc-400 hover:text-white cursor-pointer touch-manipulation"
            title="Próxima faixa"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          <button
            onClick={toggleMute}
            className="w-7 h-7 rounded-full hover:bg-white/10 active:scale-95 flex items-center justify-center transition-all text-zinc-400 hover:text-white cursor-pointer touch-manipulation"
            title={isMuted ? 'Ativar som' : 'Mutar'}
          >
            {isMuted ? (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default Player;

