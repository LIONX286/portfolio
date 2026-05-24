import { motion } from 'framer-motion';
import { GitBranch, ExternalLink, Terminal, Bot, FileCode } from 'lucide-react';

const projects = [
  {
    num: '01',
    title: 'Browser Automation Tool',
    desc: 'Python-based tool for automating repetitive web tasks. Reduces manual effort by 90% for data scraping.',
    tech: ['Python', 'Selenium', 'BeautifulSoup'],
    icon: <Terminal size={20} />,
    accent: 'card-accent-top',
    iconCol: 'text-fire', iconBg: 'bg-fire/10',
    pillCls: 'pill-fire',
  },
  {
    num: '02',
    title: 'AI Workflow Optimizer',
    desc: 'Integrated AI-assisted tool to streamline coding and content creation workflows using LLM APIs.',
    tech: ['Node.js', 'OpenAI API', 'TypeScript'],
    icon: <Bot size={20} />,
    accent: 'card-accent-violet',
    iconCol: 'text-violet', iconBg: 'bg-violet/10',
    pillCls: 'pill-violet',
  },
  {
    num: '03',
    title: 'Data Processor Script',
    desc: 'High-performance file processing engine designed to handle large datasets with minimal memory footprint.',
    tech: ['Python', 'Pandas', 'OS Module'],
    icon: <FileCode size={20} />,
    accent: 'card-accent-sky',
    iconCol: 'text-sky', iconBg: 'bg-sky/10',
    pillCls: 'pill-sky',
  },
];

const Projects = () => (
  <section id="projects" className="py-28 relative">
    <div className="max-w-6xl mx-auto px-6 w-full">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="section-tag">Projects</div>
        <h2 className="section-heading">
          Dev Ops &amp; <span className="accent">Automation</span>
        </h2>
        <p className="text-tx-mid text-sm mt-3 max-w-lg">
          Tools and scripts I've built to automate the boring stuff.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`card ${p.accent} p-7 flex flex-col group`}
          >
            <div className="flex items-start justify-between mb-6">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${p.iconBg} ${p.iconCol} group-hover:scale-110 transition-transform`}>
                {p.icon}
              </div>
              <span className="big-num">{p.num}</span>
            </div>

            <h3 className="text-tx-hi font-bold mb-2">{p.title}</h3>
            <p className="text-tx-mid text-sm leading-relaxed mb-5 flex-1">{p.desc}</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {p.tech.map((t) => (
                <span key={t} className={`pill ${p.pillCls}`}>{t}</span>
              ))}
            </div>

            <div className="flex items-center gap-5 pt-4 border-t border-line">
              <a href="#" className="flex items-center gap-1.5 text-tx-lo hover:text-tx-hi mono text-xs transition-colors">
                <GitBranch size={13} /> Source
              </a>
              <a href="#" className="flex items-center gap-1.5 text-tx-lo hover:text-fire mono text-xs transition-colors">
                <ExternalLink size={13} /> Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
