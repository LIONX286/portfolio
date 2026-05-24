import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ isDark, toggleTheme }) => (
  <button
    onClick={toggleTheme}
    aria-label="Toggle theme"
    className="fixed bottom-6 left-6 z-50 w-10 h-10 rounded-xl border border-line bg-ink-2 flex items-center justify-center text-tx-lo hover:text-fire hover:border-fire/40 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
  >
    {isDark ? <Sun size={15} /> : <Moon size={15} />}
  </button>
);

export default ThemeToggle;