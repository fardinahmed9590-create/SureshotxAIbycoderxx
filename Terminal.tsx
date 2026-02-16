
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, TrendingUp, TrendingDown, RefreshCcw, Activity, 
  Globe, ShieldCheck, Database, Cpu, Info, 
  Target, BarChart3, Binary, Layers, Zap, Gauge, Server,
  Maximize2
} from 'lucide-react';
import { LocalizationStrings, SignalData, Language } from '../types';
import { analyzeChart } from '../services/geminiService';

interface TerminalProps {
  t: LocalizationStrings;
  lang: Language;
}

const ChartDesignAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <svg className="w-full h-full">
        <motion.path
          d="M0,100 Q100,50 200,120 T400,80 T600,150 T800,40 T1000,100"
          stroke="rgba(6,182,212,0.4)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M0,150 Q150,200 300,130 T600,180 T900,100 T1200,160"
          stroke="rgba(59,130,246,0.3)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 1 }}
        />
      </svg>
      {/* Moving Data Points */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full blur-[1px]"
          initial={{ x: -10, y: Math.random() * 200 }}
          animate={{ x: '105vw' }}
          transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, delay: i * 2, ease: "linear" }}
        />
      ))}
    </div>
  );
};

const TradingViewWidget = () => (
  <div className="w-full border-t border-white/10 bg-[#05070a] p-4 lg:p-6 space-y-4">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-3">
        <Activity size={18} className="text-cyan-500" />
        <span className="text-xs font-orbitron font-bold text-white/60 tracking-widest uppercase">Live_Market_Stream</span>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-mono text-white/20 uppercase">
        <span className="px-2 py-0.5 border border-white/5 rounded bg-white/5">Auto_Update: ON</span>
        <span className="px-2 py-0.5 border border-white/5 rounded bg-white/5">Feed: TradingView</span>
      </div>
    </div>
    <div className="w-full h-[500px] md:h-[600px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative bg-black/40">
      <iframe
        src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview_12345&symbol=BINANCE:BTCUSDT&interval=1&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=0&saveimage=0&toolbarbg=000000&studies=[]&theme=dark&style=1&timezone=Etc/UTC&studies_overrides={}&overrides={}&enabled_features=[]&disabled_features=[]&locale=en&utm_source=localhost&utm_medium=widget&utm_campaign=chart"
        className="w-full h-full border-none opacity-80 hover:opacity-100 transition-opacity"
        title="Live TradingView Chart"
      />
      <div className="absolute top-4 right-4 z-10">
        <button className="p-2 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
          <Maximize2 size={16} className="text-white/40" />
        </button>
      </div>
    </div>
  </div>
);

const AIProcessLog = ({ isScanning, t }: { isScanning: boolean, t: LocalizationStrings }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const messages = [
    "PARSING_VISUAL_MATRIX...",
    "EXTRACTING_TELEMETRY...",
    "CALIBRATING_OSCILLATORS...",
    "DETECTING_ORDER_BLOCKS...",
    "MAPPING_NEURAL_NODES...",
    "CALCULATING_SIGMA_VECTORS...",
    "GEN_LOCALIZED_INTEL...",
    "STREAM_COMPLETE."
  ];

  useEffect(() => {
    if (isScanning) {
      setLogs([]);
      let i = 0;
      const interval = setInterval(() => {
        if (i < messages.length) {
          setLogs(prev => [...prev, `[SYS] ${messages[i]}`].slice(-4));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 550);
      return () => clearInterval(interval);
    }
  }, [isScanning]);

  return (
    <div className="bg-black/80 border border-white/5 p-5 rounded-3xl font-mono text-[10px] space-y-2 h-40 overflow-hidden shadow-2xl relative group">
      <div className="absolute top-2 right-4 opacity-5 group-hover:opacity-20 transition-opacity">
        <Server size={48} />
      </div>
      <div className="flex items-center gap-2 mb-3 text-cyan-500 font-bold">
        <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
        <span className="font-orbitron tracking-widest text-[9px] uppercase">Neural_Processor</span>
      </div>
      <AnimatePresence>
        {logs.length === 0 ? (
          <div className="text-white/10 italic">Awaiting connection...</div>
        ) : (
          logs.map((log, idx) => (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} key={idx+log} className={idx === logs.length - 1 ? "text-cyan-400" : "text-white/20"}>
              {log}
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
};

export const Terminal: React.FC<TerminalProps> = ({ t, lang }) => {
  const [file, setFile] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [signal, setSignal] = useState<SignalData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setFile(base64);
        processImage(base64);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const processImage = async (base64: string) => {
    setIsScanning(true);
    setSignal(null);
    try {
      const result = await analyzeChart(base64, lang);
      setTimeout(() => {
        setSignal(result);
        setIsScanning(false);
      }, 5000);
    } catch (err) {
      setIsScanning(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-7xl mx-auto relative z-10 flex flex-col bg-[#05070a]/95 border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_50px_150px_rgba(0,0,0,1)] ring-1 ring-white/5"
    >
      {/* Top HUD Bar */}
      <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-black/40">
        <div className="flex items-center gap-10">
          <div className="flex flex-col">
            <h2 className="text-lg font-orbitron font-black text-white tracking-widest uppercase">
              SureshotX<span className="text-cyan-500">.AI</span>
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] font-mono text-white/30 tracking-[0.2em] uppercase">System_Active_v.4.0</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-8 text-[9px] font-mono text-white/20 uppercase tracking-widest">
            <span className="flex items-center gap-2"><Globe size={12} className="text-cyan-500/50" /> Latency: 1ms</span>
            <span className="flex items-center gap-2"><Cpu size={12} className="text-cyan-500/50" /> Load: 12%</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
           {file && (
            <motion.button 
              whileHover={{ rotate: 180, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => { setFile(null); setSignal(null); }} 
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-white/40"
            >
              <RefreshCcw size={20} />
            </motion.button>
          )}
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
             <ShieldCheck size={20} className="text-cyan-500" />
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row flex-1 border-b border-white/5 overflow-hidden">
        {/* Workspace: Neural Scan Zone */}
        <div className="flex-1 relative flex flex-col min-h-[500px] lg:min-h-[700px] tactical-grid p-6 md:p-10 overflow-hidden">
          <div className="absolute inset-0 scanline pointer-events-none opacity-20" />
          <ChartDesignAnimation />
          
          <div className="flex-1 flex flex-col relative z-10">
            {!file ? (
              <motion.div 
                whileHover={{ scale: 1.01 }}
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 border-2 border-dashed border-white/5 rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent hover:border-cyan-500/30 transition-all cursor-pointer flex flex-col items-center justify-center p-12 group"
              >
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-cyan-500/20 blur-[60px] rounded-full scale-150 animate-pulse" />
                  <div className="w-32 h-32 rounded-[2.5rem] border border-white/10 flex items-center justify-center bg-black/60 relative z-10 shadow-3xl transition-transform group-hover:scale-110">
                    <Upload className="text-white/20 group-hover:text-cyan-500" size={56} />
                  </div>
                </div>
                <h3 className="text-2xl font-orbitron font-bold text-white mb-4 tracking-tight uppercase text-center">{t.uploadZone}</h3>
                <p className="text-[10px] font-mono text-white/20 tracking-widest uppercase">Secure_Neural_Analysis_Protocol</p>
              </motion.div>
            ) : (
              <div className="flex-1 relative rounded-[3rem] bg-black border border-white/10 overflow-hidden shadow-2xl group">
                <motion.img 
                  initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
                  src={file} className="w-full h-full object-contain" 
                />
                
                {/* HUD Elements */}
                <div className="absolute inset-0 pointer-events-none p-10 flex flex-col justify-between">
                  <div className="flex justify-between items-start font-mono text-[10px] text-cyan-400/50">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2"><Target size={12} /> SCAN_TARGET_LOCKED</div>
                      <div>POS_X: {Math.floor(Math.random()*999)}</div>
                      <div>POS_Y: {Math.floor(Math.random()*999)}</div>
                    </div>
                    <div className="px-4 py-2 border border-white/10 rounded-xl bg-black/40 backdrop-blur-md">
                      AI_SYNC_ACTIVE: 99.8%
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {isScanning && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-2xl z-50">
                      <div className="relative w-48 h-48 mb-12">
                         <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full shadow-[0_0_50px_rgba(6,182,212,0.3)]" />
                         <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }} className="absolute inset-4 border-2 border-dashed border-cyan-500/20 rounded-full" />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <Cpu size={64} className="text-cyan-500 animate-pulse" />
                         </div>
                      </div>
                      <span className="text-2xl font-orbitron font-black text-white tracking-[0.5em] uppercase animate-pulse">{t.scanning}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Intelligence Sidebar */}
        <aside className="w-full lg:w-[440px] border-t lg:border-t-0 lg:border-l border-white/5 bg-black/40 flex flex-col shrink-0 p-8 md:p-10 space-y-10">
          <AIProcessLog isScanning={isScanning} t={t} />

          <AnimatePresence mode="wait">
            {!signal ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center space-y-8 opacity-20">
                <div className="w-20 h-20 rounded-full border border-dashed border-white/20 flex items-center justify-center">
                  <Database size={40} />
                </div>
                <div className="space-y-3">
                  <h4 className="text-xs font-orbitron font-bold text-white tracking-widest uppercase">{t.waitAnalysis}</h4>
                  <p className="text-[10px] font-mono text-white/50 px-10">Awaiting visual candlestick telemetry to initialize neural prediction...</p>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-10 flex flex-col">
                {/* Result Section */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-[10px] font-orbitron tracking-widest text-white/30 uppercase font-black">
                    <span>{t.signalTitle}</span>
                    <span className="text-cyan-500/50">PRO_ALGO_v4</span>
                  </div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className={`relative p-12 rounded-[3rem] border-2 flex flex-col items-center gap-6 overflow-hidden shadow-2xl ${
                      signal.type === 'BUY' 
                      ? 'bg-green-600/10 border-green-500/40 text-green-400 glow-green' 
                      : 'bg-red-600/10 border-red-500/40 text-red-400 glow-red'
                    }`}
                  >
                    <div className="absolute inset-0 opacity-10 terminal-grid pointer-events-none" />
                    <div className="relative">
                      <div className={`absolute inset-0 blur-3xl opacity-50 scale-150 ${signal.type === 'BUY' ? 'bg-green-500' : 'bg-red-500'}`} />
                      {signal.type === 'BUY' ? <TrendingUp size={80} className="pulse-signal relative z-10" /> : <TrendingDown size={80} className="pulse-signal relative z-10" />}
                    </div>
                    <h2 className="text-4xl font-orbitron font-black tracking-tighter text-center uppercase leading-none">
                      {signal.type === 'BUY' ? t.buySignal : t.sellSignal}
                    </h2>
                  </motion.div>
                </div>

                {/* Analysis Section */}
                <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6 relative group overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <Gauge size={20} className="text-cyan-500" />
                       <span className="text-[11px] font-orbitron font-black text-white/40 uppercase tracking-widest">{t.confidence}</span>
                    </div>
                    <span className="text-2xl font-mono font-black text-white">{signal.confidence}%</span>
                  </div>

                  <div className="h-1.5 w-full bg-black/60 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${signal.confidence}%` }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className={`h-full ${signal.type === 'BUY' ? 'bg-green-500' : 'bg-red-500'}`}
                    />
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-white/30">
                      <Info size={14} />
                      <span className="text-[10px] font-orbitron uppercase tracking-widest">{t.analysisTitle}</span>
                    </div>
                    <p className="text-[13px] md:text-sm leading-relaxed text-white/70 font-inter italic tracking-normal text-left font-medium">
                      "{signal.analysis}"
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>

      {/* Real TradingView Chart Area */}
      <TradingViewWidget />
    </motion.div>
  );
};
