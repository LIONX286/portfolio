import { motion } from 'framer-motion';
import { Code, Server, Terminal, Cpu, Globe, GitBranch } from 'lucide-react';

const cats = [
  {
    title: 'Languages',
    icon: <Code size={18} />,
    accent: 'card-accent-top',
    iconCol: 'text-fire', iconBg: 'bg-fire/10',
    pillCls: 'pill-fire',
    skills: ['Python', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Bash'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: <Globe size={18} />,
    accent: 'card-accent-sky',
    iconCol: 'text-sky', iconBg: 'bg-sky/10',
    pillCls: 'pill-sky',
    skills: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Tools & Platforms',
    icon: <Terminal size={18} />,
    accent: 'card-accent-rose',
    iconCol: 'text-rose-400', iconBg: 'bg-rose-500/10',
    pillCls: 'pill-rose',
    skills: ['Git / GitHub', 'Vite', 'VS Code', 'Linux', 'Postman'],
  },
  {
    title: 'AI & Automation',
    icon: <Cpu size={18} />,
    accent: 'card-accent-green',
    iconCol: 'text-green-400', iconBg: 'bg-green-500/10',
    pillCls: 'pill-green',
    skills: ['OpenAI API', 'Selenium', 'BeautifulSoup', 'Pandas', 'LLM Workflows'],
  },
  {
    title: 'Backend & Databases',
    icon: <Server size={18} />,
    accent: 'card-accent-amber',
    iconCol: 'text-amber', iconBg: 'bg-amber/10',
    pillCls: 'pill-amber',
    skills: ['REST APIs', 'MongoDB', 'SQLite', 'Firebase', 'WebSockets'],
  },
  {
    title: 'Version Control',
    icon: <GitBranch size={18} />,
    accent: 'card-accent-violet',
    iconCol: 'text-violet', iconBg: 'bg-violet/10',
    pillCls: 'pill-violet',
    skills: ['Git', 'GitHub Actions', 'CI/CD', 'Branching Strategies', 'Code Review'],
  },
];

const Skills = () => (
  <section id="skills" className="py-28 relative">
    <div className="max-w-6xl mx-auto px-6 w-full">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="section-tag">Technical Skills</div>
        <h2 className="section-heading">
          Tech <span className="accent">Stack</span>
        </h2>
        <p className="text-tx-mid text-sm mt-3 max-w-lg">
          A curated set of technologies I use to build, automate, and ship.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cats.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className={`card ${c.accent} p-6 group`}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${c.iconBg} ${c.iconCol} group-hover:scale-110 transition-transform`}>
                {c.icon}
              </div>
              <h3 className="text-tx-hi font-semibold text-sm">{c.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <span key={s} className={`pill ${c.pillCls}`}>{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
