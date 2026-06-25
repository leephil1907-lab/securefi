import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/src/components/ui/Button';
import { Check } from 'lucide-react';

export function PricingView({ onNavigate }: { onNavigate?: (view: string) => void }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold mb-4"
        >
          Peace of Mind for <span className="text-brand-500">just 1.95% a year</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center gap-4 mb-8"
        >
           <p className="text-2xl font-bold text-brand-300">
             $10,000 wallet drain coverage for only
           </p>
           <div className="px-6 py-2 bg-white/10 rounded-full text-brand-300 font-bold text-xl backdrop-blur-sm border border-white/5">
             $17/month
           </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-white/80 max-w-2xl mx-auto"
        >
          Know how much cover you need? Get started below, or let us help you calculate the right coverage amount.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="p-12 bg-brand-500 hover:bg-brand-400 transition-colors cursor-pointer group flex flex-col justify-center min-h-[300px]"
        >
          <div className="w-12 h-12 mb-6 text-white/80 group-hover:text-white transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 className="text-3xl font-display font-bold mb-2 text-white">I already know</h3>
          <p className="text-white/80 text-lg">Choose your coverage</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-12 bg-blue-500 hover:bg-blue-400 transition-colors cursor-pointer group flex flex-col justify-center min-h-[300px] text-right items-end"
        >
          <div className="w-12 h-12 mb-6 text-white/80 group-hover:text-white transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
          </div>
          <h3 className="text-3xl font-display font-bold mb-2 text-white">Calculate For Me</h3>
          <p className="text-white/80 text-lg">Calculate your wallet's valuations</p>
        </motion.div>
      </div>
    </div>
  );
}
