import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const exps = [
  {
    title: 'B.Tech – Computer Science & Engineering',
    org: 'University',
    period: '2023 – Present',
    desc: 'Pursuing a degree in Computer Science with a focus on software development, data structures, algorithms, and modern web technologies.',
    icon: <GraduationCap size={17} />,
    iconCol: 'text-fire', iconBg: 'bg-fire/10',
    accent: 'card-accent-top',
  },
  {
    title: 'Freelance Automation Developer',
    org: 'Self-Employed',
    period: '2024 – Present',
    desc: 'Built custom Python automation scripts and web scrapers for clients — reducing manual effort by up to 90% on data-intensive workflows.',
    icon: <Briefcase size={17} />,
    iconCol: 'text-violet', iconBg: 'bg-violet/10',
    accent: 'card-accent-violet',
  },
  {
    title: 'AI Workflow Integrations',
    org: 'Personal Projects',
    period: '2024 – Present',
    desc: 'Integrated OpenAI & LLM APIs into productivity tools, automating content creation and coding assistance pipelines.',
    icon: <Briefcase size={17} />,
    iconCol: 'text-sky', iconBg: 'bg-sky/10',
    accent: 'card-accent-sky',
  },
  {
    title: 'Content Creator – Lionx286',
    org: 'YouTube / Twitch',
    period: '2022 – Present',
    desc: 'Running a gaming channel focused on competitive gameplay, guides, and community-driven content.',
    icon: <Briefcase size={17} />,
    iconCol: 'text-amber', iconBg: 'bg-amber/10',
    accent: 'card-accent-amber',
  },
];

const Experience = () => (
  <section id="experience" className="py-28 relative">
    <div className="max-w-6xl mx-auto px-6 w-full">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="section-tag">Experience</div>
        <h2 className="section-heading">
          Operator <span className="accent">Log</span>
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative pl-10">
        <div className="tl-line" />

        <div className="space-y-7">
          {exps.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {/* Dot */}
              <div className="absolute -left-[2.65rem] top-5 tl-dot" />

              <div className={`card ${e.accent} p-6 md:max-w-2xl`}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${e.iconBg} ${e.iconCol}`}>
                      {e.icon}
                    </div>
                    <div>
                      <h3 className="text-tx-hi font-semibold text-sm leading-snug">{e.title}</h3>
                      <p className={`mono text-xs uppercase tracking-wider mt-0.5 ${e.iconCol}`}>{e.org}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-tx-lo mono text-xs">
                    <Calendar size={11} />
                    {e.period}
                  </div>
                </div>
                <p className="text-tx-mid text-sm leading-relaxed pl-12">{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
