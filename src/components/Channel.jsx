import { motion } from 'framer-motion';
import { Video, Tv, ExternalLink, Radio, Signal } from 'lucide-react';
import { SiValorant } from 'react-icons/si';

const Channel = () => (
  <section id="channel" className="py-28 relative overflow-hidden">
    {/* Ambient broadcast glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 mono text-[10px] tracking-widest uppercase text-rose-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
          Live Broadcast Center
        </div>
        <h2 className="section-heading">
          Media <span className="accent">Hub</span>
        </h2>
        <div className="mt-3 w-32 h-0.5 bg-gradient-to-r from-rose-500/60 to-transparent" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured clip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 relative bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden group cursor-pointer hover:border-rose-500/30 hover:shadow-[0_0_40px_rgba(244,63,94,0.15)] transition-all duration-300"
        >
          <div className="aspect-video relative overflow-hidden bg-ink-3">
            <img
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000"
              alt="Gaming Thumbnail"
              className="w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Play button with glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-16 h-16 rounded-full bg-orange-500/80 flex items-center justify-center shadow-[0_0_32px_rgba(249,115,22,0.5)] border border-orange-400/50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="pill pill-rose mb-2 inline-block shadow-[0_0_15px_rgba(244,63,94,0.4)]">Featured Clip</span>
              <h3 className="text-tx-hi font-bold text-lg mt-1 flex items-center gap-2">
                Epic <SiValorant className="text-rose-400" size={18} /> Clutch — Lionx286
              </h3>
            </div>
          </div>

          {/* Broadcast bar at bottom */}
          <div className="px-5 py-3 bg-slate-950/50 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Signal size={14} className="text-rose-400 animate-pulse" />
              <span className="mono text-[10px] text-tx-lo tracking-wider">BROADCASTING</span>
            </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-rose-500/60 rounded-full"
                style={{ height: 8 + i * 2 }}
                animate={{ scaleY: [0.5, 1.5, 0.5] }}
                transition={{ duration: 1 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-rose-500/40 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-rose-500/40 rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-rose-500/40 rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-rose-500/40 rounded-br-lg" />
        </motion.div>

        {/* Channel info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <div className="relative p-6 bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl flex-1 hover:border-orange-500/30 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)] transition-all duration-300 group">
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500/50 via-rose-500/50 to-purple-500/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <Video size={20} />
              </div>
              <div>
                <div className="text-tx-hi font-bold">Lionx286</div>
                <div className="mono text-xs text-tx-lo">YouTube Channel</div>
              </div>
            </div>

            <p className="text-tx-mid text-sm leading-relaxed mb-5">
              Fun, experimental, and gameplay-focused content. From high-rank grinds to
              chaotic co-op sessions — this is where the journey lives.
            </p>

            <div className="space-y-2.5">
              <motion.a
                href="https://www.youtube.com/@LIONX286"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-orange-500/5 border border-orange-500/20 hover:bg-orange-500/15 hover:border-orange-500/40 transition-all group/link text-sm"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-tx-mid group-hover/link:text-tx-hi font-medium transition-colors flex items-center gap-2">
                  <Radio size={14} className="text-orange-400" /> YouTube Channel
                </span>
                <ExternalLink size={15} className="text-orange-400" />
              </motion.a>
              <motion.a
                href="#"
                className="flex items-center justify-between p-3 rounded-xl bg-purple-500/5 border border-purple-500/20 hover:bg-purple-500/15 hover:border-purple-500/40 transition-all group/link text-sm"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-tx-mid group-hover/link:text-tx-hi font-medium transition-colors flex items-center gap-2">
                  <Tv size={14} className="text-purple-400" /> Twitch Stream
                </span>
                <Tv size={15} className="text-purple-400" />
              </motion.a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[{ l: 'Platform', v: 'YouTube' }, { l: 'Focus', v: 'Gaming' }].map((s) => (
              <motion.div
                key={s.l}
                whileHover={{ scale: 1.05, y: -2 }}
                className="p-4 text-center bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300 cursor-default"
              >
                <div className="display font-black text-tx-hi text-lg">{s.v}</div>
                <div className="mono text-xs text-tx-lo mt-0.5">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Channel;
