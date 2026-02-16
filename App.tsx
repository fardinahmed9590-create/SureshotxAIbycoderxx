
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CandleBackground } from './components/CandleBackground';
import { LanguageToggle } from './components/LanguageToggle';
import { Terminal } from './components/Terminal';
import { LoginChartAnimation } from './components/LoginChartAnimation';
import { Language } from './types';
import { TRANSLATIONS } from './constants';
import { Mail, Lock, Send, ShieldCheck, AlertCircle, Cpu, Loader2, Fingerprint, Crosshair } from 'lucide-react';

// Simulated Hardware ID Generation
const getDeviceId = () => {
  let id = localStorage.getItem('sureshot_device_id');
  if (!id) {
    id = 'SX-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    localStorage.setItem('sureshot_device_id', id);
  }
  return id;
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [email, setEmail] = useState('');
  const [licenseKey, setLicenseKey] = useState('');
  const [error, setError] = useState('');
  const [deviceId] = useState(getDeviceId());

  const t = TRANSLATIONS[lang];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. Validate Format (Exactly 3 Uppercase Letters)
    const uppercaseChars = licenseKey.match(/[A-Z]/g) || [];
    if (uppercaseChars.length !== 3) {
      setError(t.invalidKey || "Invalid Format: Must contain exactly 3 capital letters.");
      return;
    }

    // 2. Device Locking Logic
    const vaultStr = localStorage.getItem('license_vault') || '{}';
    const vault = JSON.parse(vaultStr);

    if (vault[licenseKey] && vault[licenseKey] !== deviceId) {
      setError("DEVICE LOCK: License bound to another hardware ID.");
      return;
    }

    // Bind key to this device if it's new
    if (!vault[licenseKey]) {
      vault[licenseKey] = deviceId;
      localStorage.setItem('license_vault', JSON.stringify(vault));
    }

    // Trigger Premium Boot Sequence
    setIsBooting(true);
    setTimeout(() => {
      setIsBooting(false);
      setIsLoggedIn(true);
    }, 2800);
  };

  return (
    <div className="min-h-screen relative flex flex-col selection:bg-blue-500/30 bg-[#02040a] overflow-x-hidden font-inter text-slate-200 scroll-smooth">
      <CandleBackground />

      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 relative z-10 py-6">
        <AnimatePresence mode="wait">
          {isBooting ? (
            <motion.div 
              key="boot"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="relative">
                <div className="absolute inset-0 blur-[100px] bg-cyan-500/30 animate-pulse rounded-full" />
                <div className="w-24 h-24 border-2 border-cyan-500/20 rounded-full flex items-center justify-center relative z-10">
                   <Loader2 size={48} className="text-cyan-500 animate-spin" />
                </div>
              </div>
              <div className="text-center space-y-3">
                <p className="text-sm font-orbitron tracking-[0.6em] text-cyan-400 animate-pulse uppercase">Authenticating_Neural_Node</p>
                <div className="flex items-center gap-2 justify-center text-[10px] font-mono text-white/20 uppercase tracking-widest">
                  <Fingerprint size={12} /> HWID: {deviceId}
                </div>
              </div>
            </motion.div>
          ) : !isLoggedIn ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[460px] relative group"
            >
              {/* Card Decoration */}
              <div className="bg-[#05070a]/95 backdrop-blur-[40px] rounded-[2.5rem] p-6 md:p-10 border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.9)] relative overflow-hidden">
                
                <div className="flex flex-col items-center mb-6">
                  {/* Candle Animation Bar - Compacted */}
                  <div className="mb-4 w-full">
                    <LoginChartAnimation />
                  </div>

                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative mb-4"
                  >
                    <div className="absolute inset-0 bg-cyan-500/20 blur-2xl scale-150 rounded-full" />
                    <div className="relative w-28 h-28 rounded-full border border-cyan-500/30 bg-black flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)] overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 via-transparent to-cyan-500/10" />
                       <div className="relative flex items-center justify-center w-full h-full p-3">
                          <img 
                            src="https://raw.githubusercontent.com/Ayan-sx/SureshotX.AI/main/logo.png" 
                            alt="SureshotX.AI Logo" 
                            className="w-full h-full object-contain relative z-10 brightness-125"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                              const parent = (e.target as HTMLImageElement).parentElement;
                              if (parent) {
                                parent.innerHTML = `
                                  <div class="relative flex items-center justify-center">
                                    <div class="absolute inset-0 animate-pulse text-cyan-500 opacity-50">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>
                                    </div>
                                    <span class="text-4xl font-orbitron font-black text-white relative z-10 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">X</span>
                                  </div>
                                `;
                              }
                            }}
                          />
                       </div>
                    </div>
                  </motion.div>
                  
                  <h1 className="text-3xl font-inter font-black tracking-tight text-white mb-0.5">
                    SureshotX.AI
                  </h1>
                  <p className="text-white/40 text-xs font-medium tracking-wide">Professional Trading Intelligence</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-white/80 ml-1 uppercase tracking-wider">Email Address</label>
                    <div className="relative group/input">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-cyan-500 transition-colors" size={16} />
                      <input 
                        required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full bg-[#0d111a] border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-500/50 focus:bg-[#0f172a] transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-white/80 ml-1 uppercase tracking-wider">License Key</label>
                    <div className="relative group/input">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-cyan-500 transition-colors" size={16} />
                      <input 
                        required type="password" value={licenseKey} onChange={(e) => setLicenseKey(e.target.value)}
                        placeholder="Enter your 3-Cap key"
                        className={`w-full bg-[#0d111a] border rounded-xl pl-11 pr-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:bg-[#0f172a] transition-all text-sm ${error ? 'border-red-500/50' : 'border-white/10'}`}
                      />
                    </div>
                    {error && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-[11px] text-red-500 font-bold mt-1.5 ml-1">
                        <AlertCircle size={12} /> {error}
                      </motion.div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01, boxShadow: '0 0 20px rgba(37,99,235,0.4)' }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-blue-600 hover:bg-blue-500 py-3.5 rounded-xl text-white font-bold text-sm shadow-xl transition-all uppercase tracking-widest mt-2"
                  >
                    Verify
                  </motion.button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center gap-4">
                  <div className="text-center w-full">
                    <a 
                      href="https://t.me/coderxx" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all group/link w-full justify-center"
                    >
                      <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center border border-white/5">
                        <Send size={14} className="text-cyan-400 group-hover/link:scale-110 transition-transform" />
                      </div>
                      <div className="flex flex-col items-start">
                        <span className="text-[10px] text-white/30 uppercase font-black leading-none mb-0.5">Need a license?</span>
                        <span className="text-xs font-bold text-white group-hover/link:text-cyan-400">Contact @coderxx</span>
                      </div>
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-2 px-3 py-1 bg-black/40 rounded-lg border border-white/5">
                    <Fingerprint size={10} className="text-white/20" />
                    <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{deviceId}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <Terminal t={t} lang={lang} key="terminal" />
          )}
        </AnimatePresence>
      </main>

      <footer className="z-10 py-6 relative mt-auto">
        <LanguageToggle current={lang} onSelect={setLang} />
        <p className="text-center text-[9px] text-white/10 mt-4 font-orbitron tracking-[0.5em] uppercase px-4">
          SURESHOTX_AI // NEURAL_SECURED // V4.0
        </p>
      </footer>
    </div>
  );
};

export default App;
