import { motion } from 'framer-motion';
import { SiGmail, SiDiscord, SiEpicgames, SiValorant } from 'react-icons/si';

const GenshinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L7 7.5V12l5 5 5-5V7.5L12 2zm0 2.5l3.5 3.8V11.3L12 14.5l-3.5-3.2V8.3L12 4.5z" />
    <path d="M12 8a2 2 0 100 4 2 2 0 000-4z" opacity="0.7" />
    <path d="M5.5 10L2 12l3.5 2 1-2-1-2zM18.5 10l-1 2 1 2L22 12l-3.5-2zM12 17l-5 2.5L12 22l5-2.5L12 17z" opacity="0.8" />
  </svg>
);

const profiles = [
  { label: 'Email',         value: 'tejavarma997@gmail.com',           href: 'mailto:tejavarma997@gmail.com', icon: <SiGmail size={17} />,    iconCol: 'text-rose-400', iconBg: 'bg-rose-500/10',  accent: 'card-accent-rose' },
  { label: 'Discord',       value: 'lionx286',                          href: 'https://discord.com/users/lionx286', icon: <SiDiscord size={17} />,  iconCol: 'text-indigo',   iconBg: 'bg-indigo/10',    accent: 'card-accent-violet' },
  { label: 'Epic Games',    value: 'lionx143',                          href: null, icon: <SiEpicgames size={17} />, iconCol: 'text-tx-mid',   iconBg: 'bg-white/05',     accent: '' },
  { label: 'Valorant',      value: 'LIONX#7699',                       href: null, icon: <SiValorant size={17} />,  iconCol: 'text-rose-400',  iconBg: 'bg-rose-500/10',  accent: 'card-accent-rose' },
  { label: 'Genshin Impact',value: 'UID: 868701790',                   href: null, icon: <GenshinIcon size={17} />, iconCol: 'text-amber',     iconBg: 'bg-amber/10',     accent: 'card-accent-amber' },
];

const GamingProfiles = () => (
  <section id="profiles" className="py-28 relative">
    <div className="max-w-6xl mx-auto px-6 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="section-tag">Identity</div>
        <h2 className="section-heading">
          Gaming <span className="accent">Profiles</span>
        </h2>
        <p className="text-tx-mid text-sm mt-3 max-w-lg">
          My digital footprints across different realms.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {profiles.map((p) => {
          const Wrap = p.href ? 'a' : 'div';
          const props = p.href ? { href: p.href, target: '_blank', rel: 'noopener noreferrer' } : {};
          return (
            <Wrap key={p.label} {...props} className={`card ${p.accent} p-4 flex items-center gap-4 no-underline group hover:-translate-y-1`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${p.iconBg} ${p.iconCol} group-hover:scale-110 transition-transform`}>
                {p.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="mono text-[10px] text-tx-lo uppercase tracking-widest mb-0.5">{p.label}</p>
                <p className="text-tx-hi text-sm font-medium truncate">{p.value}</p>
              </div>
              {p.href && <div className="w-1.5 h-1.5 rounded-full bg-fire opacity-60 flex-shrink-0" />}
            </Wrap>
          );
        })}
      </motion.div>
    </div>
  </section>
);

export default GamingProfiles;
