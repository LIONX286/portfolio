import { motion } from 'framer-motion';
import { Gamepad2, Users } from 'lucide-react';
import { SiValorant, SiPubg } from 'react-icons/si';

const GenshinIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9L12 1ZM12 5.5L10.5 10.5L5.5 12L10.5 13.5L12 18.5L13.5 13.5L18.5 12L13.5 10.5L12 5.5Z" />
  </svg>
);

const games = [
  {
    name: 'Valorant',
    role: 'Main Game',
    desc: 'High-stakes tactical shooter. Focus on precise gunplay and strategic ability usage.',
    icon: <SiValorant size={20} />,
    image: null,
    accent: 'card-accent-rose',
    iconCol: 'text-rose-400', iconBg: 'bg-rose-500/10',
    badge: 'LIONX#7699', badgeCls: 'pill-sky',
  },
  {
    name: 'BGMI',
    role: 'Top 100 Conqueror',
    desc: 'Battle Royale mastery. Proven track record of survival and combat efficiency.',
    icon: <SiPubg size={20} />,
    image: null,
    accent: 'card-accent-top',
    iconCol: 'text-fire', iconBg: 'bg-fire/10',
    badge: 'UID: 5231878210', badgeCls: 'pill-fire',
  },
  {
    name: 'Fortnite',
    role: 'Casual / Competitive',
    desc: 'Fast-paced building and combat. Exploring the evolving metaverse of gaming.',
    icon: <Gamepad2 size={20} />,
    image: null,
    accent: 'card-accent-rose',
    iconCol: 'text-rose-400', iconBg: 'bg-rose-500/10',
    badge: 'lionx143', badgeCls: 'pill-rose',
  },
  {
    name: 'Palworld / Minecraft',
    role: 'Exploration',
    desc: 'Open-world survival and creativity. Building empires and discovering new realms.',
    icon: <Users size={20} />,
    image: null,
    accent: 'card-accent-green',
    iconCol: 'text-green-400', iconBg: 'bg-green-500/10',
    badge: 'EXPLORE', badgeCls: 'pill-green',
  },
  {
    name: 'Mini Militia',
    role: 'OG Classic',
    desc: 'Chaos and combat in a 2D world. One of the first competitive experiences.',
    icon: <Gamepad2 size={20} />,
    image: null,
    accent: 'card-accent-amber',
    iconCol: 'text-amber', iconBg: 'bg-amber/10',
    badge: 'OG', badgeCls: 'pill-amber',
  },
  {
    name: 'Genshin Impact',
    role: 'World Traveler',
    desc: 'Open-world exploration and elemental combat. Exploring the vast world of Teyvat.',
    icon: <GenshinIcon size={20} />,
    image: null,
    accent: 'card-accent-amber',
    iconCol: 'text-amber', iconBg: 'bg-amber/10',
    badge: 'UID: 868701790', badgeCls: 'pill-amber',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, rotateX: -10 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Gaming = () => (
  <section id="gaming" className="py-28 relative overflow-hidden">
    {/* Background accents */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 mono text-[10px] tracking-widest uppercase text-orange-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          Loadout Ready
        </div>
        <h2 className="section-heading">
          Gaming <span className="accent">Arsenal</span>
        </h2>
        <p className="text-tx-mid text-sm mt-3 max-w-lg">
          Games I've mastered, competed in, and lived through.
        </p>
        <div className="mt-4 w-32 h-0.5 bg-gradient-to-r from-orange-500/60 to-transparent" />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{ perspective: '1000px' }}
      >
        {games.map((g, i) => (
          <motion.div
            key={g.name}
            variants={cardVariants}
            whileHover={{
              y: -8,
              rotateX: 2,
              rotateY: -2,
              transition: { duration: 0.3 },
            }}
            className={`relative bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden group cursor-default hover:border-orange-500/30 hover:shadow-[0_0_30px_rgba(249,115,22,0.15)] transition-all duration-300`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Top tech line */}
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-orange-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

            {g.image && (
              <div className="h-40 overflow-hidden relative">
                <img
                  src={g.image}
                  alt={g.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/50 to-transparent" />
                <span className={`absolute top-3 right-3 pill ${g.badgeCls}`}>{g.badge}</span>
              </div>
            )}

            <div className="p-6">
              {!g.image && (
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${g.iconBg} ${g.iconCol} group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300`}>
                    {g.icon}
                  </div>
                  <span className={`pill ${g.badgeCls}`}>{g.badge}</span>
                </div>
              )}
              <h3 className="text-tx-hi font-bold mb-1 group-hover:text-orange-300 transition-colors duration-300">{g.name}</h3>
              <p className={`mono text-xs uppercase tracking-wider mb-3 ${g.iconCol}`}>{g.role}</p>
              <p className="text-tx-mid text-sm leading-relaxed">{g.desc}</p>
            </div>

            {/* Bottom corner accents */}
            <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-white/10 rounded-br-lg group-hover:border-orange-500/30 transition-colors duration-300" />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-14 text-center relative"
      >
        <div className="h-px w-full max-w-md mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
        <motion.p
          className="text-tx-lo italic mono text-sm"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          "Gaming is not just entertainment; it is where I experiment, compete, and evolve."
        </motion.p>
      </motion.div>
    </div>
  </section>
);

export default Gaming;
