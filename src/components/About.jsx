import { motion } from 'framer-motion';
import { Trophy, User, Code, Rocket } from 'lucide-react';
import { SiValorant } from 'react-icons/si';

const cards = [
  {
    icon: <Trophy size={20} />,
    title: 'PUBG Legend',
    desc: 'Top 100 Conqueror — mastering strategy and precision in battle royale.',
    accent: 'card-accent-top',
    iconCol: 'text-fire',
    iconBg: 'bg-fire/10',
  },
  {
    icon: <SiValorant size={20} />,
    title: 'Valorant Main',
    desc: 'Active since 2021. Competitive playstyle with high-impact executes.',
    accent: 'card-accent-rose',
    iconCol: 'text-rose-400',
    iconBg: 'bg-rose-500/10',
  },
  {
    icon: <Code size={20} />,
    title: 'Developer',
    desc: 'Building tools bridging gaming and productivity with Python and AI.',
    accent: 'card-accent-violet',
    iconCol: 'text-violet',
    iconBg: 'bg-violet/10',
  },
  {
    icon: <span className="font-black text-base leading-none">C</span>,
    title: 'Creator',
    desc: 'Sharing gameplay, experiments, and guides on channel Lionx286.',
    accent: 'card-accent-amber',
    iconCol: 'text-amber',
    iconBg: 'bg-amber/10',
  }];

// Stagger configs
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const About = () => (
  <section id="about" className="py-28 relative overflow-hidden">
    {/* Ambient glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mono text-[10px] tracking-widest uppercase text-cyan-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          System Status: Online
        </div>
        <h2 className="section-heading">
          Operator <span className="accent">Profile</span>
        </h2>
        <div className="mt-3 w-32 h-0.5 bg-gradient-to-r from-cyan-500/60 to-transparent" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Bio — system status card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-2"
        >
          <div className="relative p-7 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.1)] hover:shadow-[0_0_60px_rgba(139,92,246,0.2)] transition-shadow duration-500">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 via-cyan-500 to-purple-500" />
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(rgba(6,182,212,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.8) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            {/* Identity row */}
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-white/10 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center display font-black text-white text-base shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                T
              </div>
              <div>
                <div className="font-semibold text-tx-hi">Teja Varma</div>
                <div className="mono text-xs text-tx-lo">/ Lionx286</div>
              </div>
              <div className="ml-auto">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)] animate-pulse" />
              </div>
            </div>

            <p className="text-tx-mid text-sm leading-relaxed mb-6 relative z-10">
              I'm a passionate gamer and content creator who spends most of my time
              exploring different games and sharing the experience. Beyond the screen, I'm a{' '}
              <span className="text-fire font-medium text-orange-400 drop-shadow-[0_0_5px_rgba(249,115,22,0.5)]">B.Tech student</span> diving deep into
              software development, automation, and the frontier of AI tools.
            </p>

            {/* Data grid with glass cards */}
            <div className="grid grid-cols-2 gap-3 relative z-10">
              {[
                { icon: <User size={13} />, label: 'Name',   value: 'Teja Varma' },
                { icon: <Code size={13} />, label: 'Alias',  value: 'Lionx286' },
                { icon: <Rocket size={13}/>,label: 'Focus',  value: 'Automation' },
                { icon: <Trophy size={13}/>,label: 'Role',   value: 'Competitor' },
              ].map((r) => (
                <motion.div
                  key={r.label}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="bg-slate-800/40 backdrop-blur-md rounded-xl p-3 border border-white/5 hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 cursor-default"
                >
                  <div className="flex items-center gap-1.5 text-tx-lo mono text-[10px] mb-1 uppercase tracking-wider">
                    {r.icon} {r.label}
                  </div>
                  <div className="text-tx-hi text-sm font-medium">{r.value}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <motion.div
          className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {cards.map((c) => (
            <motion.div
              key={c.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative p-6 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden cursor-default group hover:border-white/20 hover:shadow-lg transition-all duration-300`}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className={`w-10 h-10 rounded-xl ${c.iconBg} ${c.iconCol} flex items-center justify-center mb-4 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-shadow duration-300`}>
                {c.icon}
              </div>
              <h3 className="text-tx-hi font-semibold mb-2 group-hover:text-orange-300 transition-colors duration-300">{c.title}</h3>
              <p className="text-tx-mid text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
