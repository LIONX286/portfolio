import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SiValorant, SiPubg } from 'react-icons/si';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 relative overflow-hidden"
    >
      {/* Cinematic background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-black z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.12)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(139,92,246,0.12)_0%,_transparent_50%)]" />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] z-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(249,115,22,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating particles (decorative orbs) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-xl opacity-30"
            style={{
              width: 80 + Math.random() * 120,
              height: 80 + Math.random() * 120,
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              background:
                i % 3 === 0
                  ? 'radial-gradient(circle, rgba(249,115,22,0.6), transparent)'
                  : i % 3 === 1
                  ? 'radial-gradient(circle, rgba(139,92,246,0.5), transparent)'
                  : 'radial-gradient(circle, rgba(6,182,212,0.5), transparent)',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mono text-[10px] tracking-widest uppercase text-orange-400 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
              Online — Ready to Play
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="display text-6xl md:text-7xl lg:text-8xl font-black leading-[0.92] mb-6 tracking-tight"
            >
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                Teja
              </span>
              <br />
              <span className="text-tx-hi relative">
                Varma
                <span className="absolute -bottom-2 left-0 w-24 h-0.5 bg-gradient-to-r from-orange-500 to-transparent" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-tx-mid text-lg mb-8 max-w-md"
            >
              B.Tech Student | Gamer | Vibe Coder | Unemployed
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex gap-10 justify-center lg:justify-start"
            >
              {[{ value: '8+', label: 'Years Gaming' }].map((s) => (
                <div key={s.label} className="relative">
                  <div className="absolute -inset-3 rounded-xl bg-orange-500/5 blur-md border border-orange-500/10" />
                  <div className="relative">
                    <div className="display text-3xl font-black bg-gradient-to-br from-orange-300 to-orange-500 bg-clip-text text-transparent">
                      {s.value}
                    </div>
                    <div className="mono text-xs text-tx-lo mt-0.5 tracking-wider">{s.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.9, type: 'spring', stiffness: 80 }}
            className="flex-shrink-0 relative"
          >
            <div className="w-72 h-72 md:w-80 md:h-80 relative">
              {/* Outer rotating ring */}
              <motion.svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 320 320"
                fill="none"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="160"
                  cy="160"
                  r="155"
                  stroke="url(#ringGrad)"
                  strokeWidth="1"
                  strokeDasharray="6 14"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f97316" />
                    <stop offset="0.5" stopColor="#fbbf24" />
                    <stop offset="1" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Inner rotating ring (counter) */}
              <motion.svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 320 320"
                fill="none"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="160"
                  cy="160"
                  r="148"
                  stroke="url(#innerRing)"
                  strokeWidth="0.5"
                  strokeDasharray="3 8"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                <defs>
                  <linearGradient id="innerRing" x1="0" y1="0" x2="0" y2="320" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Glow behind image */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-orange-500/30 via-purple-500/20 to-cyan-500/20 blur-3xl animate-pulse" />

              {/* Profile image container */}
              <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                <img src={profileImg} alt="Teja Varma" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 via-transparent to-cyan-900/20" />
              </div>

              {/* Floating badges on orbital paths */}
              <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0"
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 pointer-events-auto"
                  >
                    <div className="glass rounded-lg px-3 py-1.5 border border-orange-500/30 mono text-[10px] whitespace-nowrap flex items-center gap-1.5 bg-black/40 backdrop-blur-md shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                      <SiPubg className="text-orange-400" size={14} />
                      <span className="text-orange-300 font-bold">PUBG</span>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0"
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-auto"
                  >
                    <div className="glass rounded-lg px-3 py-1.5 border border-rose-500/30 mono text-[10px] whitespace-nowrap flex items-center gap-1.5 bg-black/40 backdrop-blur-md shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                      <SiValorant className="text-rose-400" size={14} />
                      <span className="text-rose-300 font-bold">Lionx286</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Corner accents */}
              <div className="absolute -top-1 -left-1 w-8 h-8 border-l-2 border-t-2 border-orange-500/60 rounded-tl-lg" />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-r-2 border-b-2 border-cyan-500/60 rounded-br-lg" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="mono text-tx-lo text-xs tracking-widest uppercase">Scroll</span>
          <motion.a
            href="#about"
            className="text-orange-400 hover:text-orange-300 transition-colors scroll-indicator"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
