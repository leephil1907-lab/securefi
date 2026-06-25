import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Lock, Activity, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { FloatingWallet } from '@/src/components/3d/FloatingWallet';

export function LandingView({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="pt-32 pb-24 space-y-32 relative">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 text-center min-h-[70vh] flex items-center justify-center">
        {/* 3D Background Wallet */}
        <FloatingWallet />

        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto space-y-8 pointer-events-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/50 backdrop-blur-md mb-4 shadow-xl">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-sm font-medium text-white/80">Next-Gen Web3 Security</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-tight drop-shadow-2xl">
            Trace and Protect <br/>
            <span className="text-brand-500">Your Crypto Assets</span>
          </h1>
          
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            The ultimate Web3 security platform for tracing lost or hidden coins, preventing wallet compromise, and securing your digital legacy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button size="lg" className="w-full sm:w-auto group">
              Get Covered Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto backdrop-blur-md bg-white/10" onClick={() => onNavigate('pricing')}>
              View Plans
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 md:p-12 text-center overflow-hidden relative"
        >
          {/* Dot pattern background */}
          <div className="absolute inset-0 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.05]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white text-left max-w-3xl">
              Crypto Theft <span className="text-brand-500">Coverage</span> for Drains, Scams, and More.
            </h2>
            <p className="text-xl md:text-2xl text-white/80 text-left font-mono max-w-3xl mb-8 leading-relaxed">
              In 2024, there were 332,000 victims of crypto theft, totaling $494,000,000 in losses.
            </p>
            
            <div className="text-left mb-12">
               <Button size="lg" className="px-8 font-bold tracking-wider rounded-xl">GET COVERED NOW</Button>
            </div>
            
            <div className="text-left max-w-xl text-xs font-mono text-white/40 mb-12 leading-relaxed">
              THIS ARTWORK REGENERATES ANNUALLY, VISUALIZING THE LATEST STATS. CURRENT VISUALIZATION: 2024. DATA PROVIDED BY SCAMSNIFFER.
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-white/10">
              <div className="bg-black/30 rounded-2xl p-8 backdrop-blur-sm border border-white/5 text-center">
                <div className="text-4xl md:text-5xl font-mono font-bold text-white mb-2">$315,000+</div>
                <div className="text-sm text-white/60 uppercase tracking-widest font-mono">CURRENTLY COVERED</div>
              </div>
              <div className="bg-black/30 rounded-2xl p-8 backdrop-blur-sm border border-white/5 text-center">
                <div className="text-4xl md:text-5xl font-mono font-bold text-white mb-2">13+</div>
                <div className="text-sm text-white/60 uppercase tracking-widest font-mono">BLOCKCHAINS SUPPORTED</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Blockchains Supported Section */}
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xl text-white/80 mb-12">You only need one membership to cover your wallets across the major blockchains.</p>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-16">
            {[
              { name: "Abstract", img: "https://cryptologos.cc/logos/ethereum-eth-logo.png" },
              { name: "Arbitrum", img: "https://cryptologos.cc/logos/arbitrum-arb-logo.png" },
              { name: "Avalanche", img: "https://cryptologos.cc/logos/avalanche-avax-logo.png" },
              { name: "Base", img: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/base/info/logo.png" },
              { name: "Blast", img: "https://cryptologos.cc/logos/ethereum-eth-logo.png" },
              { name: "Bitcoin", img: "https://cryptologos.cc/logos/bitcoin-btc-logo.png" },
              { name: "BNB Chain", img: "https://cryptologos.cc/logos/bnb-bnb-logo.png" },
              { name: "Ethereum", img: "https://cryptologos.cc/logos/ethereum-eth-logo.png" },
              { name: "Optimism", img: "https://cryptologos.cc/logos/optimism-op-logo.png" },
              { name: "Polygon", img: "https://cryptologos.cc/logos/polygon-matic-logo.png" },
              { name: "Solana", img: "https://cryptologos.cc/logos/solana-sol-logo.png" },
              { name: "Sonic", img: "https://cryptologos.cc/logos/ethereum-eth-logo.png" },
              { name: "TON", img: "https://cryptologos.cc/logos/toncoin-ton-logo.png" }
            ].map((chain, i) => (
              <motion.div 
                key={chain.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col items-center gap-2"
              >
                 <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md border border-white/10 overflow-hidden p-2">
                    <img src={chain.img} alt={chain.name} className="w-full h-full object-contain" />
                 </div>
                 <span className="text-xs font-medium text-white/80">{chain.name}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="grid grid-cols-3 max-w-2xl mx-auto text-center border-t border-white/10 pt-12">
             <div className="border-r border-white/10">
               <div className="text-3xl font-bold mb-1">10</div>
               <div className="text-white/60 text-sm">Wallets<br/>Max</div>
             </div>
             <div className="border-r border-white/10">
               <div className="text-3xl font-bold mb-1">13</div>
               <div className="text-white/60 text-sm">Blockchains</div>
             </div>
             <div>
               <div className="text-3xl font-bold mb-1">∞</div>
               <div className="text-white/60 text-sm">Assets<br/>Protected</div>
             </div>
          </div>
          
          <div className="mt-24">
             <h2 className="text-4xl font-display font-bold mb-4">When We Cover <br/><span className="text-brand-500">Real Crypto Theft</span></h2>
             <p className="text-xl text-white/60">Secure.Fi covers you against the hacks and scams that actually happen.</p>
          </div>
        </div>
      </section>

      {/* Storytelling: Threat Detection */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-500/5 skew-y-[-2deg] transform origin-top-left" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm font-medium border border-red-500/20">
                <ShieldAlert className="w-4 h-4" /> Live Threat Intelligence
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Hackers move fast.<br/>
                <span className="text-gradient-brand">We move faster.</span>
              </h2>
              <p className="text-xl text-white/60 leading-relaxed">
                Our AI-driven engine monitors mempools across 12+ chains in real-time, detecting malicious smart contracts, phishing attempts, and approval drains before they confirm.
              </p>
              
              <ul className="space-y-4 pt-4">
                {[
                  "Pre-transaction security simulations",
                  "Automated wallet revocation on threat detection",
                  "Real-time dark web credential monitoring"
                ].map((text, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <div className="w-2 h-2 rounded-full bg-brand-500" />
                    {text}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
               {/* Threat Map Image */}
               <div className="rounded-2xl overflow-hidden border border-brand-500/30 shadow-[0_0_50px_rgba(139,92,246,0.15)] relative">
                 <img src="/src/assets/images/crypto_threat_map_1782421073078.jpg" alt="Global Threat Map" className="w-full h-auto object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                 <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="font-mono text-sm text-brand-400">SCAN_ACTIVE // MEMPOOL</span>
                    <span className="flex items-center gap-2 text-xs">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      SYSTEM ONLINE
                    </span>
                 </div>
               </div>
               
               {/* Floating elements */}
               <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-3 backdrop-blur-xl"
               >
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Exploit Blocked</div>
                    <div className="text-xs text-white/60">Saved $45,200</div>
                  </div>
               </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Want to know how claims work?</h2>
          <p className="text-xl text-white/60">See how we process claims, support members, and keep things fair.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            {[
              {
                step: "1. Pay processing fee",
                time: "Instant",
                desc: "Nominal fee (~$15 avg)",
                icon: Activity
              },
              {
                step: "2. Submit claim",
                time: "5-20 minutes",
                desc: "Share incident details",
                icon: FileText
              },
              {
                step: "3. KYC",
                time: "30 minutes to 1 hour",
                desc: "Verify your identity",
                icon: Lock
              },
              {
                step: "4. Investigation",
                time: "1-5 days",
                desc: "On-chain analysis",
                icon: ShieldAlert
              },
              {
                step: "5. Follow up",
                time: "1 week",
                desc: "Clarify details if needed. Final approval decision.",
                icon: CheckCircle2
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white/5 transition-colors"
              >
                <div className="flex flex-col">
                  <h3 className="text-xl font-bold mb-1">{item.step}</h3>
                  <p className="text-white/60 mb-2">{item.desc}</p>
                  <div className="text-brand-400 font-medium text-sm">{item.time}</div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400">
                  <item.icon className="w-6 h-6" />
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative"
          >
             <div className="rounded-2xl overflow-hidden border border-brand-500/30 shadow-[0_0_50px_rgba(139,92,246,0.15)] relative h-full">
               <img src="/src/assets/images/claims_processing_1782421089367.jpg" alt="Claims Processing" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
             </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
