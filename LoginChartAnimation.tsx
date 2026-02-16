
import React from 'react';
import { motion } from 'framer-motion';

export const LoginChartAnimation: React.FC = () => {
  const bars = Array.from({ length: 12 });

  return (
    <div className="flex items-end gap-1.5 h-16 w-full justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-500">
      {bars.map((_, i) => {
        const isGreen = i % 2 === 0;
        return (
          <div key={i} className="flex flex-col items-center">
            {/* Upper Wick */}
            <motion.div
              animate={{ height: [4, 12, 6] }}
              transition={{ duration: 1.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
              className={`w-[1px] ${isGreen ? 'bg-green-500' : 'bg-red-500'}`}
            />
            {/* Candle Body */}
            <motion.div
              animate={{ 
                height: isGreen ? [15, 30, 20] : [25, 12, 28],
                y: isGreen ? [0, -5, 0] : [0, 5, 0]
              }}
              transition={{ 
                duration: 2 + Math.random(), 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className={`w-2.5 rounded-sm ${isGreen ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]'}`}
            />
            {/* Lower Wick */}
            <motion.div
              animate={{ height: [6, 10, 4] }}
              transition={{ duration: 1.8 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
              className={`w-[1px] ${isGreen ? 'bg-green-500' : 'bg-red-500'}`}
            />
          </div>
        );
      })}
    </div>
  );
};
