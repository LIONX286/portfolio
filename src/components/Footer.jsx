import { Mail, Video, MessageCircle, GitBranch } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  const links = [
    { href: 'mailto:tejavarma997@gmail.com', icon: <Mail size={15} />, label: 'Email' },
    { href: 'https://www.youtube.com/@LIONX286', icon: <Video size={15} />, label: 'YouTube', ext: true },
    { href: 'https://discord.com/users/lionx286', icon: <MessageCircle size={15} />, label: 'Discord' },
    { href: '#', icon: <GitBranch size={15} />, label: 'GitHub' },
  ];

  return (
    <footer className="border-t border-line py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-fire flex items-center justify-center display font-black text-ink text-sm">
              T
            </div>
            <div>
              <div className="display font-bold text-tx-hi leading-tight">
                Teja Varma<span className="text-fire">.</span>
              </div>
              <div className="mono text-xs text-tx-lo">// Lionx286 · Gamer</div>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.ext ? '_blank' : undefined}
                rel={l.ext ? 'noopener noreferrer' : undefined}
                aria-label={l.label}
                className="w-9 h-9 rounded-xl border border-line flex items-center justify-center text-tx-lo hover:text-fire hover:border-fire/40 bg-ink-2 transition-all"
              >
                {l.icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="mono text-xs text-tx-lo">
            © {year} Teja Varma. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
