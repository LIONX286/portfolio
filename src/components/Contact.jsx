import { motion } from 'framer-motion';
import { Send, Shield, Lock, Terminal } from 'lucide-react';

const Contact = () => (
  <section id="contact" className="py-28 relative overflow-hidden">
    {/* Ambient glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mono text-[10px] tracking-widest uppercase text-cyan-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Secure Connection
        </div>
        <h2 className="section-heading">
          Get <span className="accent">In Touch</span>
        </h2>
        <p className="text-tx-mid text-sm mt-3 max-w-lg">
          Have a question or just want to say hi? Drop me a message below.
        </p>
        <div className="mt-4 w-32 h-0.5 bg-gradient-to-r from-cyan-500/60 to-transparent" />
      </motion.div>

      <div className="flex justify-center">
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-2xl"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Terminal card */}
          <div className="relative bg-slate-950/80 backdrop-blur-xl border border-cyan-500/20 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.08)] hover:shadow-[0_0_60px_rgba(6,182,212,0.12)] transition-shadow duration-500">
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-3 bg-slate-900/80 border-b border-cyan-500/10">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-cyan-400" />
                <span className="mono text-xs text-cyan-400 tracking-wider">secure_terminal_v2.0.exe</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-[10px] mono text-green-400">
                  <Lock size={10} />
                  ENCRYPTED
                </div>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 space-y-5">
              {/* Decorative code line */}
              <div className="flex items-center gap-2 text-[10px] mono text-tx-lo mb-4 opacity-60 border-b border-white/5 pb-2">
                <span className="text-cyan-500">$</span>
                <span>init contact_form --secure</span>
                <span className="animate-pulse">_</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2 group">
                  <label className="mono text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                    <Shield size={10} /> Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-tx-hi placeholder:text-tx-lo/40 focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 hover:border-white/20"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-cyan-500/0 group-focus-within:from-cyan-500/50 group-focus-within:via-cyan-500/50 group-focus-within:to-cyan-500/50 transition-all duration-300" style={{ transform: 'translateY(100%)' }} />
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="mono text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                    <Shield size={10} /> Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-tx-hi placeholder:text-tx-lo/40 focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 hover:border-white/20"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="mono text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                  <Shield size={10} /> Message
                </label>
                <div className="relative">
                  <textarea
                    rows={5}
                    placeholder="Enter your message..."
                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-tx-hi placeholder:text-tx-lo/40 focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 hover:border-white/20 resize-none"
                  />
                </div>
              </div>

              {/* Status indicators */}
              <div className="flex items-center gap-3 text-[10px] mono text-tx-lo/40">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span>Connection: Stable</span>
                </div>
                <span>|</span>
                <div className="flex items-center gap-1">
                  <Lock size={10} className="text-cyan-400" />
                  <span>TLS 1.3</span>
                </div>
              </div>

              <motion.button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(249,115,22,0.3)] border border-orange-400/30 hover:shadow-[0_0_40px_rgba(249,115,22,0.5)] hover:from-orange-400 hover:to-amber-500 transition-all duration-300"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <Send size={16} className="text-white" />
                Send Message
              </motion.button>
            </div>

            {/* Bottom tech bar */}
            <div className="px-5 py-2 bg-slate-900/60 border-t border-cyan-500/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-0.5 bg-cyan-500/60 rounded-full"
                    style={{ height: 4 + i * 2 }}
                    animate={{ scaleY: [0.5, 1.5, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                  />
                ))}
              </div>
                <span className="mono text-[10px] text-tx-lo/40">LISTENING...</span>
              </div>
              <div className="flex gap-1">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-0.5 bg-cyan-500/20 rounded-full"
                    style={{ width: 12 + Math.sin(i) * 6 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  </section>
);

export default Contact;
