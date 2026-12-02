import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiGithub,
  SiInstagram,
  SiX,
  SiCounterstrike,
  SiSoundcloud,
  SiSpotify
} from 'react-icons/si';
import { ChevronRight, Eye, EyeOff } from 'lucide-react';
import Cursor from './components/Cursor';
import Player from './components/Player';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCardVisible, setIsCardVisible] = useState(true);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const links = [
    {
      label: 'GitHub',
      handle: '@augdev1',
      url: 'https://github.com/augdev1',
      icon: <SiGithub className="w-[18px] h-[18px] text-white/90 group-hover:text-white transition-colors" />
    },
    {
      label: 'Instagram',
      handle: '@augrocky',
      url: 'https://www.instagram.com/augrocky/',
      icon: <SiInstagram className="w-[18px] h-[18px] text-white/90 group-hover:text-white transition-colors" />
    },
    {
      label: 'X',
      handle: '@augrockyy',
      url: 'https://x.com/augrockyy',
      icon: <SiX className="w-4 h-4 text-white/90 group-hover:text-white transition-colors" />
    },
    {
      label: 'Counter-Strike',
      handle: 'extr3myz',
      url: 'https://allstar.gg/u/extr3myz',
      icon: <SiCounterstrike className="w-[18px] h-[18px] text-white/90 group-hover:text-white transition-colors" />
    },
    {
      label: 'SoundCloud',
      handle: '@augustorockyy',
      url: 'https://soundcloud.com/augustorockyy',
      icon: <SiSoundcloud className="w-[18px] h-[18px] text-white/90 group-hover:text-white transition-colors" />
    },
    {
      label: 'Spotify',
      handle: 'augrocky',
      url: 'https://open.spotify.com/user/31geegozwf2tqz5s2qvxix2x5bp4',
      icon: <SiSpotify className="w-[18px] h-[18px] text-white/90 group-hover:text-white transition-colors" />
    }
  ];

  const handleRowMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: 'easeOut'
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-white selection:bg-white/20 selection:text-white overflow-x-hidden">
      {/* Custom Cursor */}
      <Cursor />

      {/* Responsive Fullscreen Fixed Cosmic Background */}
      <div
        onClick={() => {
          if (!isCardVisible) setIsCardVisible(true);
        }}
        className={`fixed inset-0 z-0 overflow-hidden bg-black transition-all ${
          !isCardVisible ? 'cursor-pointer' : 'pointer-events-none'
        }`}
        title={!isCardVisible ? "Clique em qualquer lugar para reexibir o card" : undefined}
      >
        <picture className="w-full h-full block">
          {/* Desktop & Tablet Widescreen: Native High-Res 16:9 Landscape Artwork */}
          <source media="(min-width: 768px)" srcSet="/images/bg-desktop.jpg" />
          {/* Mobile Portrait: Native Vertical Wallpaper */}
          <img
            src="/images/bg-mobile.jpg"
            alt="Cosmic Vortex Horizon"
            className="w-full h-full object-cover object-center select-none"
          />
        </picture>
        {/* Subtle dark tint and vignette for enhanced contrast */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      {/* Main Content Container - Fixed & Smoothly scrollable on very compact screens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="fixed inset-0 z-10 flex flex-col items-center justify-start sm:justify-center px-3.5 sm:px-6 lg:px-8 py-2 sm:py-6 overflow-y-auto select-none"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-sm sm:max-w-md mx-auto flex flex-col items-center my-auto"
        >
          {/* Top Floating Toggle Button */}
          <motion.button
            variants={itemVariants}
            onClick={() => setIsCardVisible(!isCardVisible)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`mb-2 sm:mb-2.5 px-3 py-1 sm:px-3.5 sm:py-1 rounded-full glass-morphism border flex items-center gap-1.5 transition-all duration-300 shadow-xl cursor-pointer select-none group ${
              isCardVisible
                ? 'border-white/15 bg-black/60 text-zinc-400 hover:text-white hover:border-white/30 hover:bg-black/80'
                : 'border-emerald-500/40 bg-black/85 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
            }`}
            title={isCardVisible ? "Ocultar card (Ver imagem de fundo)" : "Mostrar card"}
          >
            {isCardVisible ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-[11px] font-mono tracking-wider">Ocultar card</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[11px] font-mono tracking-wider font-medium">Mostrar card</span>
              </>
            )}
          </motion.button>

          {/* Card & Player Container with smooth opacity fade */}
          <motion.div
            animate={{
              opacity: isCardVisible ? 1 : 0,
              scale: isCardVisible ? 1 : 0.96,
              filter: isCardVisible ? 'blur(0px)' : 'blur(4px)',
              pointerEvents: isCardVisible ? 'auto' : 'none'
            }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="w-full flex flex-col gap-2 sm:gap-2.5"
          >
            {/* Main Liquid Glass Card */}
            <motion.div
              variants={itemVariants}
              className="liquid-glass rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 relative overflow-hidden"
            >
              {/* Subtle top specular reflection */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

              {/* Horizontal Profile Header */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 mb-5 sm:mb-6"
              >
                {/* Avatar */}
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 ring-1 ring-white/20 shadow-lg">
                    <img
                      src="/images/aug1.jpg"
                      alt="Augusto Sousa"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Name & Minimal Subtitle */}
                <div className="min-w-0 flex-1 text-left">
                  <h1 className="text-xl sm:text-[26px] font-bold tracking-tight leading-tight text-white truncate">
                    Augusto Sousa
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal mt-0.5 truncate">
                    Música &middot; Tecnologia &middot; IA &middot; CS
                  </p>
                </div>
              </motion.div>

              {/* Sleek Translucent Link Rows */}
              <motion.div
                variants={itemVariants}
                className="space-y-2 sm:space-y-2.5"
              >
                {links.map((link, index) => (
                  <motion.button
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.012 }}
                    whileTap={{ scale: 0.985 }}
                    onMouseMove={handleRowMouseMove}
                    onClick={() => window.open(link.url, '_blank')}
                    className="w-full liquid-glass-row rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-3 group cursor-pointer text-left overflow-hidden"
                  >
                    {/* Radial Spotlight Hover Layer */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(180px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.14), transparent 70%)'
                      }}
                    />

                    {/* Left: Crisp Icon + Label */}
                    <div className="relative z-10 flex items-center gap-3 min-w-0">
                      <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                        {link.icon}
                      </div>
                      <span className="text-white/95 group-hover:text-white font-medium text-sm sm:text-[15px] tracking-tight truncate transition-colors">
                        {link.label}
                      </span>
                    </div>

                    {/* Right: Monospace Handle + Minimal Chevron */}
                    <div className="relative z-10 flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-zinc-400 group-hover:text-zinc-200 text-xs sm:text-[13px] font-mono transition-colors">
                        {link.handle}
                      </span>
                      <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-200" />
                    </div>
                  </motion.button>
                ))}
              </motion.div>

              {/* Minimal Footer */}
              <motion.div
                variants={itemVariants}
                className="mt-4 pt-3 border-t border-white/[0.06] text-center text-[11px] text-zinc-500 font-mono"
              >
                <span>&copy; 2026 augrocky</span>
              </motion.div>
            </motion.div>

            {/* Floating Pill Audio Player */}
            <motion.div variants={itemVariants} className="w-full flex justify-center mt-1">
              <Player />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;
