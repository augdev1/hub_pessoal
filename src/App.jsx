import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion
} from 'framer-motion';
import {
  SiGithub,
  SiInstagram,
  SiX,
  SiCounterstrike,
  SiSoundcloud,
  SiSpotify
} from 'react-icons/si';
import {
  ChevronRight,
  ChevronDown,
  ArrowUp,
  Eye,
  EyeOff,
  Music,
  Cpu,
  Sparkles,
  Crosshair
} from 'lucide-react';
import Cursor from './components/Cursor';
import Player from './components/Player';

const LINKS = [
  {
    label: 'GitHub',
    handle: '@augdev1',
    url: 'https://github.com/augdev1',
    accent: '#ffffff',
    Icon: SiGithub
  },
  {
    label: 'Instagram',
    handle: '@augrocky',
    url: 'https://www.instagram.com/augrocky/',
    accent: '#E1306C',
    Icon: SiInstagram
  },
  {
    label: 'X',
    handle: '@augrockyy',
    url: 'https://x.com/augrockyy',
    accent: '#ffffff',
    Icon: SiX
  },
  {
    label: 'Counter-Strike',
    handle: 'extr3myz',
    url: 'https://allstar.gg/u/extr3myz',
    accent: '#DE9B35',
    Icon: SiCounterstrike
  },
  {
    label: 'SoundCloud',
    handle: '@augustorockyy',
    url: 'https://soundcloud.com/augustorockyy',
    accent: '#FF5500',
    Icon: SiSoundcloud
  },
  {
    label: 'Spotify',
    handle: 'augrocky',
    url: 'https://open.spotify.com/user/31geegozwf2tqz5s2qvxix2x5bp4',
    accent: '#1DB954',
    Icon: SiSpotify
  }
];

const STORY_ITEMS = [
  { num: '01', word: 'Música', detail: 'Beats, produção & atmosfera', Icon: Music },
  { num: '02', word: 'Tecnologia', detail: 'Código, interfaces & sistemas', Icon: Cpu },
  { num: '03', word: 'IA', detail: 'Automação, agentes & futuro', Icon: Sparkles },
  { num: '04', word: 'CS', detail: 'Precisão, reflexo & competitivo', Icon: Crosshair }
];

/* ---------- Story Bento Card: compact, cohesive & scroll-driven ---------- */
function StoryCard({ item, index, onMouseMove, reduce }) {
  const { Icon } = item;
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={reduce ? undefined : { y: -3 }}
      onMouseMove={onMouseMove}
      className="liquid-glass rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-hidden group transition-colors duration-300"
    >
      {/* Top specular highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      {/* Mouse spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(220px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.12), transparent 70%)'
        }}
      />

      <div className="relative z-10 flex items-center justify-between mb-3 sm:mb-4">
        <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/[0.06] border border-white/12 flex items-center justify-center text-white/85 group-hover:text-white group-hover:border-white/25 transition-colors">
          <Icon className="w-4 h-4" />
        </span>
        <span className="font-label text-[10px] sm:text-[11px] tracking-[0.2em] text-zinc-500 tabular-nums">
          {item.num}
        </span>
      </div>

      <h3 className="relative z-10 font-display font-bold tracking-tight leading-[1.2] pb-0.5 text-[15px] sm:text-xl bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
        {item.word}
      </h3>
      <p className="relative z-10 mt-1 text-xs sm:text-[13px] leading-relaxed text-zinc-400 group-hover:text-zinc-300 transition-colors">
        {item.detail}
      </p>
    </motion.div>
  );
}

function App() {
  const [isCardVisible, setIsCardVisible] = useState(true);
  const reduce = useReducedMotion();
  const currentYear = new Date().getFullYear();

  /* Global page progress (top bar + background parallax) */
  const { scrollYProgress } = useScroll();
  const progressBar = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.25 });
  const bgScale = useTransform(progressBar, [0, 1], [1.1, 1]);
  const bgDim = useTransform(progressBar, [0, 0.45, 1], [0.25, 0.55, 0.65]);

  /* Hero: fades, lifts and shrinks smoothly as you scroll away */
  const heroRef = useRef(null);
  const { scrollYProgress: rawHeroProg } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroProg = useSpring(rawHeroProg, { stiffness: 110, damping: 26, mass: 0.25 });
  const heroY = useTransform(heroProg, [0, 1], [0, -120]);
  const heroOpacity = useTransform(heroProg, [0, 0.78], [1, 0]);
  const heroScale = useTransform(heroProg, [0, 1], [1, 0.92]);

  /* Story: subtle scroll-linked parallax as section passes through viewport */
  const storyRef = useRef(null);
  const { scrollYProgress: rawStoryProg } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start']
  });
  const storyProg = useSpring(rawStoryProg, { stiffness: 100, damping: 26, mass: 0.25 });
  const storyY = useTransform(storyProg, [0, 1], [24, -24]);

  const handleRowMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 70, scale: 0.95, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.07, delayChildren: 0.2 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -18 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="relative text-white selection:bg-white/20 selection:text-white overflow-x-clip">
      <Cursor />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progressBar }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-gradient-to-r from-white/30 via-white to-white/30"
      />

      {/* Fixed cosmic background with scroll parallax */}
      <div
        onClick={() => {
          if (!isCardVisible) setIsCardVisible(true);
        }}
        className={`fixed inset-0 z-0 overflow-hidden bg-black ${
          !isCardVisible ? 'cursor-pointer' : 'pointer-events-none'
        }`}
        title={!isCardVisible ? 'Clique em qualquer lugar para reexibir o conteúdo' : undefined}
      >
        <motion.picture style={reduce ? undefined : { scale: bgScale }} className="w-full h-full block">
          <source media="(min-width: 768px)" srcSet="/images/bg-desktop.jpg" />
          <img
            src="/images/bg-mobile.jpg"
            alt="Cosmic Vortex Horizon"
            className="w-full h-full object-cover object-center select-none"
          />
        </motion.picture>
        <motion.div style={{ opacity: bgDim }} className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      {/* Floating toggle (top-right) */}
      <motion.button
        onClick={() => setIsCardVisible(!isCardVisible)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed top-3 right-3 sm:top-5 sm:right-5 z-40 px-3 py-1.5 rounded-full glass-morphism border flex items-center gap-1.5 transition-colors duration-300 select-none group ${
          isCardVisible
            ? 'border-white/15 text-zinc-400 hover:text-white hover:border-white/30'
            : 'border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
        }`}
        title={isCardVisible ? 'Ocultar conteúdo (ver imagem de fundo)' : 'Mostrar conteúdo'}
      >
        {isCardVisible ? (
          <EyeOff className="w-3.5 h-3.5" />
        ) : (
          <Eye className="w-3.5 h-3.5 animate-pulse" />
        )}
        <span className="hidden sm:inline text-[11px] font-mono tracking-wider">
          {isCardVisible ? 'Ocultar' : 'Mostrar'}
        </span>
      </motion.button>

      {/* Scrollable story */}
      <motion.main
        animate={{
          opacity: isCardVisible ? 1 : 0
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: isCardVisible ? 'auto' : 'none' }}
        className="relative z-10"
      >
        {/* ---------- 01 · HERO ---------- */}
        <section
          id="intro"
          ref={heroRef}
          className="relative min-h-screen h-[100svh] flex flex-col items-center justify-center px-6 text-center"
        >
          <motion.div
            style={reduce ? undefined : { y: heroY, opacity: heroOpacity, scale: heroScale }}
            className="flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[clamp(5rem,18vw,8rem)] h-[clamp(5rem,18vw,8rem)] mb-6 sm:mb-8"
            >
              <div className="absolute -inset-3 rounded-full bg-white/10 blur-2xl" />
              <div className="relative w-full h-full rounded-full overflow-hidden ring-1 ring-white/30 shadow-2xl">
                <img src="/images/aug1.jpg" alt="Augusto Sousa" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-label text-[11px] sm:text-xs uppercase tracking-[0.3em] text-zinc-400 mb-4 sm:mb-5"
            >
              augrocky · {currentYear}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight leading-[1.08] pb-2 text-[clamp(2.15rem,9.2vw,6.2rem)] bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent"
            >
              Augusto
              <br />
              Sousa
            </motion.h1>
          </motion.div>

          <motion.button
            onClick={() => scrollTo('story')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Role</span>
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.span>
          </motion.button>
        </section>

        {/* ---------- 02 · STORY (compact 2x2 Bento scrollytelling) ---------- */}
        <section
          id="story"
          ref={storyRef}
          className="relative flex flex-col items-center justify-center px-3.5 sm:px-6 py-14 sm:py-20"
        >
          <motion.div
            style={reduce ? undefined : { y: storyY }}
            className="w-full max-w-[540px]"
          >
            {/* Section Header + Scroll Progress */}
            <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
              <p className="font-label text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.28em] text-zinc-400">
                01 — O que me move
              </p>
              <div className="w-20 sm:w-28 h-[2px] bg-white/15 rounded-full overflow-hidden flex-shrink-0">
                <motion.div
                  style={reduce ? undefined : { scaleX: storyProg }}
                  className="h-full origin-left bg-white/85 rounded-full"
                />
              </div>
            </div>

            {/* Compact 2x2 Liquid Glass Bento Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {STORY_ITEMS.map((item, i) => (
                <StoryCard
                  key={item.word}
                  item={item}
                  index={i}
                  onMouseMove={handleRowMouseMove}
                  reduce={reduce}
                />
              ))}
            </div>
          </motion.div>
        </section>

        {/* ---------- 03 · CONNECT (card + player) ---------- */}
        <section
          id="connect"
          className="relative flex flex-col items-center justify-center px-3.5 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[540px] font-label text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.28em] text-zinc-500 mb-5 sm:mb-6"
          >
            02 — Conecte-se
          </motion.p>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="w-full max-w-[540px] flex flex-col gap-3"
          >
            {/* Main Liquid Glass Card */}
            <div className="liquid-glass glow-border rounded-[24px] sm:rounded-[32px] p-4 sm:p-7 relative overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/[0.06] blur-3xl" />

              {/* Header */}
              <motion.div variants={rowVariants} className="relative flex items-center gap-4 sm:gap-5 mb-6">
                <div className="relative w-[clamp(3.75rem,14vw,5rem)] h-[clamp(3.75rem,14vw,5rem)] flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 ring-1 ring-white/25 shadow-lg">
                    <img src="/images/aug1.jpg" alt="Augusto Sousa" className="w-full h-full object-cover" />
                  </div>
                  <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-[3px] ring-[#121318]" />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <h2 className="font-display font-bold tracking-tight leading-tight text-white truncate text-[clamp(1.1rem,4.2vw,1.5rem)]">
                    Augusto Sousa
                  </h2>
                  <p className="text-[clamp(0.75rem,2.6vw,0.875rem)] text-zinc-300/80 mt-1 truncate">
                    Música &middot; Tecnologia &middot; IA &middot; CS
                  </p>
                </div>
              </motion.div>

              {/* Links */}
              <div className="relative space-y-2.5 sm:space-y-3">
                {LINKS.map(({ label, handle, url, accent, Icon }) => (
                  <motion.a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={rowVariants}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    onMouseMove={handleRowMouseMove}
                    style={{ '--accent': accent }}
                    className="liquid-glass-row w-full rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-3 group text-left overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(200px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.14), transparent 70%)'
                      }}
                    />

                    <span className="relative z-10 flex items-center gap-3 sm:gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 text-white/85 transition-colors duration-300 group-hover:text-[color:var(--accent)] group-hover:border-white/20">
                        <Icon className="w-[17px] h-[17px]" />
                      </span>
                      <span className="text-white/95 font-medium text-[15px] sm:text-base tracking-tight truncate">
                        {label}
                      </span>
                    </span>

                    <span className="relative z-10 flex items-center gap-1.5 min-w-0">
                      <span className="hidden min-[380px]:inline text-zinc-400 group-hover:text-zinc-200 text-xs sm:text-[13px] font-mono truncate transition-colors">
                        {handle}
                      </span>
                      <ChevronRight className="w-4 h-4 flex-shrink-0 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-200" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Player docked under the card */}
            <motion.div variants={rowVariants} className="w-full">
              <Player />
            </motion.div>
          </motion.div>
        </section>

        {/* ---------- FOOTER ---------- */}
        <footer className="relative pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 flex flex-col items-center gap-3 text-zinc-500">
          <button
            onClick={() => scrollTo('intro')}
            className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.3em] hover:text-white transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Topo
          </button>
          <span className="font-mono text-[11px]">&copy; {currentYear} augrocky</span>
        </footer>
      </motion.main>
    </div>
  );
}

export default App;
