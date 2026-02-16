
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const Candle = ({ x, delay, duration, height, isBullish }: any) => {
  return (
    <motion.div
      initial={{ y: '100vh', opacity: 0 }}
      animate={{ y: '-20vh', opacity: [0, 0.4, 0.4, 0] }}
      transition={{ 
        duration, 
        repeat: Infinity, 
        delay, 
        ease: 'linear' 
      }}
      className="absolute pointer-events-none"
      style={{ left: `${x}%` }}
    >
      <div className={`w-1 rounded-sm ${isBullish ? 'bg-green-500/30' : 'bg-red-500/30'}`} style={{ height: `${height * 1.5}px`, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }} />
      <div className={`w-3 rounded-md ${isBullish ? 'bg-green-500/40' : 'bg-red-500/40'}`} style={{ height: `${height}px`, marginTop: `${height * 0.25}px` }} />
    </motion.div>
  );
};

export const CandleBackground: React.FC = () => {
  const candles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 20,
      height: 30 + Math.random() * 60,
      isBullish: Math.random() > 0.5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#020617]">
      {candles.map((c) => (
        <Candle key={c.id} {...c} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.05)_0%,transparent_50%)]" />
    </div>
  );
};
