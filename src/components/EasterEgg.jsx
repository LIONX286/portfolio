import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert } from 'lucide-react';

const EasterEgg = () => {
  const [isHacked, setIsHacked] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsHacked(!isHacked)}
        className="w-9 h-9 border border-line bg-ink-2 rounded-xl flex items-center justify-center text-tx-lo hover:text-fire hover:border-fire/40 transition-all"
        title="System Override"
      >
        <Terminal size={14} />
      </motion.button>

      <AnimatePresence>
        {isHacked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 z-[101] bg-black pointer-events-none flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 opacity-20 mono text-green-500 text-xs leading-none overflow-hidden whitespace-pre">
              {Array(100).fill('0101101011010110101010101010110101101011010101101').join('\n')}
            </div>
            <div className="relative z-10 text-center p-8 border-4 border-green-500 bg-black shadow-[0_0_30px_rgba(34,197,94,0.5)]">
              <ShieldAlert size={64} className="text-green-500 mx-auto mb-4 animate-pulse" />
              <h2 className="text-4xl font-black text-green-500 mb-2 mono tracking-tighter">SYSTEM COMPROMISED</h2>
              <p className="text-green-500 mono text-sm">LIONX286_SUDO_ACCESS_GRANTED</p>
              <button
                onClick={(e) => { e.stopPropagation(); setIsHacked(false); }}
                className="mt-6 px-4 py-2 bg-green-500 text-black font-bold uppercase text-xs hover:bg-white transition-colors pointer-events-auto"
              >
                Exit Override
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EasterEgg;
