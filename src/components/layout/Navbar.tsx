import React from 'react';
import { Shield, ChevronDown } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { useWallet } from '@/src/context/WalletContext';
import { motion } from 'framer-motion';

export function Navbar({ onNavigate }: { onNavigate: (view: string) => void }) {
  const { isConnected, connect, disconnect, address, isConnecting, balance, network } = useWallet();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate('landing')}
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.3)] group-hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all">
            <img
              src="/src/assets/images/secure_fi_logo_1782421047588.jpg"
              alt="Secure.Fi Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xl font-display font-bold tracking-tight group-hover:text-brand-100 transition-colors">
            Secure.Fi
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate('landing')} className="text-sm font-medium text-white/70 hover:text-white transition-colors">Features</button>
          <button onClick={() => onNavigate('pricing')} className="text-sm font-medium text-white/70 hover:text-white transition-colors">Pricing</button>
          <button onClick={() => onNavigate('learn')} className="text-sm font-medium text-white/70 hover:text-white transition-colors">Learn</button>
          {isConnected && (
            <button onClick={() => onNavigate('dashboard')} className="text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
              Dashboard
            </button>
          )}
        </div>

        {/* Wallet Area */}
        <div className="flex items-center gap-3">
          {isConnected ? (
            <div className="flex items-center gap-3">
              {/* Network Badge */}
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                {network}
              </div>

              {/* Balance + Address */}
              <button
                onClick={() => import('@/src/config/appkit').then(m => m.modal.open({ view: 'Account' }))}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-600/10 border border-brand-500/20 hover:bg-brand-600/20 transition-all"
              >
                <div className="flex flex-col items-end">
                  <span className="text-xs text-white/50 leading-none">{balance} ETH</span>
                  <span className="text-sm font-mono text-white/90 leading-tight">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                </div>
                <ChevronDown size={14} className="text-white/40" />
              </button>

              <Button variant="secondary" size="sm" onClick={disconnect}>
                Disconnect
              </Button>
            </div>
          ) : (
            <Button onClick={connect} isLoading={isConnecting} className="relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-400 to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Connect Wallet</span>
            </Button>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
