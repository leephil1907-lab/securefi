import React, { useState } from 'react';
import { WalletProvider, useWallet } from '@/src/context/WalletContext';
import { Navbar } from '@/src/components/layout/Navbar';
import { LandingView } from '@/src/components/views/Landing';
import { PricingView } from '@/src/components/views/Pricing';
import { DashboardView } from '@/src/components/views/Dashboard';
import { AnimatePresence, motion } from 'framer-motion';

function AppContent() {
  const [currentView, setCurrentView] = useState('landing');
  const { isConnected } = useWallet();

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020202] selection:bg-brand-500/30">
      {/* Global abstract background effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Animated Glows */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-600/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[150px]" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      </div>

      <div className="relative z-10">
        <Navbar onNavigate={setCurrentView} />
        
        <main>
          <AnimatePresence mode="wait">
            {currentView === 'landing' && (
              <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <LandingView onNavigate={setCurrentView} />
              </motion.div>
            )}
            {currentView === 'pricing' && (
              <motion.div key="pricing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <PricingView />
              </motion.div>
            )}
            {currentView === 'learn' && (
              <motion.div key="learn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-24 max-w-4xl mx-auto px-6 text-center">
                 <h1 className="text-4xl font-display font-bold mb-6">Reality Check</h1>
                 <p className="text-xl text-white/50">Crypto vs Traditional Banking</p>
                 <div className="glass-panel p-8 mt-12 text-left">
                    <p className="text-white/80 mb-4">When you lose your credit card, the bank reverses the charge. When your crypto wallet is drained, there is no undo button. We built Secure.Fi to fix this.</p>
                 </div>
              </motion.div>
            )}
            {currentView === 'dashboard' && isConnected && (
              <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <DashboardView />
              </motion.div>
            )}
            {currentView === 'dashboard' && !isConnected && (
              <motion.div key="unauth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-40 text-center">
                <h2 className="text-2xl font-bold mb-4">Please connect your wallet first.</h2>
                <button onClick={() => setCurrentView('landing')} className="text-brand-400 hover:text-brand-300">Return Home</button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}
