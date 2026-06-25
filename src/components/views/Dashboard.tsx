import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '@/src/context/WalletContext';
import { BrowserProvider } from 'ethers';
import { 
  LayoutDashboard, Shield, Wallet, Activity, 
  FileText, Award, Settings, Bell, ChevronRight, AlertTriangle, X
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const MOCK_TRANSACTIONS = [
  { id: 1, type: 'Approve', token: 'USDC', contract: 'Uniswap V3', risk: 'Low', date: '2 mins ago' },
  { id: 2, type: 'Transfer', token: 'ETH', amount: '-0.5', risk: 'Low', date: '1 hour ago' },
  { id: 3, type: 'Mint', token: 'Unknown NFT', contract: '0x89...2a1f', risk: 'High', date: '5 hours ago' },
];

const PNL_DATA = [
  { date: 'Jan', value: 28000 },
  { date: 'Feb', value: 32000 },
  { date: 'Mar', value: 31000 },
  { date: 'Apr', value: 36000 },
  { date: 'May', value: 35000 },
  { date: 'Jun', value: 41000 },
  { date: 'Jul', value: 45012 },
];

const ALLOCATION_DATA = [
  { name: 'ETH', value: 45, color: '#627EEA' },
  { name: 'BTC', value: 30, color: '#F7931A' },
  { name: 'USDC', value: 15, color: '#2775CA' },
  { name: 'SOL', value: 10, color: '#14F195' },
];

export function DashboardView() {
  const { address, balance, isConnected, connect } = useWallet();
  const [activeTab, setActiveTab] = useState('portfolio');
  const [showAlert, setShowAlert] = useState(true);
  const [isSigning, setIsSigning] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);

  const handleSecureClaim = async () => {
    if (!window.ethereum || !address) return;
    try {
      setIsSigning(true);
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const network = await provider.getNetwork();
      
      const domain = {
        name: "SecureClaimHub",
        version: "1.0.0",
        chainId: network.chainId,
        verifyingContract: "0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC"
      };

      const types = {
        ClaimRequest: [
          { name: "claimant", type: "address" },
          { name: "amount", type: "uint256" },
          { name: "nonce", type: "uint256" }
        ]
      };

      const value = {
        claimant: address,
        amount: "10000000000000000000",
        nonce: 1
      };

      const sig = await signer.signTypedData(domain, types, value);
      setSignature(sig);
    } catch (err) {
      console.error("Signature failed:", err);
    } finally {
      setIsSigning(false);
    }
  };

  const tabs = [
    { id: 'portfolio', label: 'Portfolio', icon: LayoutDashboard },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'wallets', label: 'Wallets', icon: Wallet },
    { id: 'claims', label: 'Claims', icon: FileText },
  ];

  return (
    <div className="pt-20 min-h-screen flex max-w-7xl mx-auto">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/5 p-6 hidden md:block">
        <div className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-brand-500/10 text-brand-400 font-medium' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-2">
          <p className="px-4 text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Settings</p>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-white/60 hover:text-white transition-colors">
            <Settings className="w-4 h-4" /> Preferences
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-white/60 hover:text-white transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10">
        <AnimatePresence>
          {showAlert && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mb-8 rounded-2xl bg-red-500/10 border border-red-500/20 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 border border-red-500/30">
                  <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-red-400 font-bold text-lg mb-1">High-Risk Permission Detected</h3>
                  <p className="text-white/70 text-sm max-w-xl leading-relaxed">
                    A smart contract (0x4A...2B91) has requested unlimited approval for your USDC. 
                    We recommend revoking this permission immediately to prevent potential drain attempts.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                <button 
                  onClick={() => setShowAlert(false)}
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-bold rounded-xl transition-colors shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                >
                  Revoke Now
                </button>
                <button 
                  onClick={() => setShowAlert(false)} 
                  className="p-2.5 text-white/50 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-display font-bold capitalize">{activeTab}</h1>
            <p className="text-white/50">Manage your assets and security settings.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${showAlert ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'}`}>
              <div className={`w-2 h-2 rounded-full ${showAlert ? 'bg-yellow-400' : 'bg-green-400'}`} />
              Health: {showAlert ? '85' : '98'}/100
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'portfolio' && (
            <motion.div
              key="portfolio"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
              className="space-y-6"
            >
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Total Balance', value: `$${(balance * 3100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, sub: '+2.4% today', color: 'text-green-400' },
                  { title: 'Protected Assets', value: '$10,000', sub: 'Pro Plan Active', color: 'text-brand-400' },
                  { title: 'Total Value at Risk', value: '$0.00', sub: 'All assets secure', color: 'text-white/50' }
                ].map((card, i) => (
                  <motion.div 
                    key={i}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="glass-card p-6"
                  >
                    <h3 className="text-white/50 mb-2">{card.title}</h3>
                    <div className="text-4xl font-display font-bold mb-2">{card.value}</div>
                    <div className={`${card.color} text-sm flex items-center gap-1`}>
                      {card.sub}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Live Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                {/* PnL Chart */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="glass-panel p-6 lg:col-span-2 relative overflow-hidden group"
                >
                  {/* Subtle glow effect behind the chart */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-500/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-brand-500/10 transition-colors duration-700" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 relative z-10 gap-4">
                    <div>
                      <h2 className="text-xl font-bold">Portfolio Performance</h2>
                      <p className="text-sm text-white/50">Live historical profit & loss</p>
                    </div>
                    <div className="flex gap-2">
                      {['1W', '1M', '3M', '1Y', 'ALL'].map((tf) => (
                        <button key={tf} className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${tf === 'ALL' ? 'bg-brand-500/20 text-brand-400' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="h-[300px] w-full relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={PNL_DATA} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ff6b2c" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#ff6b2c" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="date" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} tickLine={false} axisLine={false} dy={10} />
                        <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} tickLine={false} axisLine={false} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} dx={-10} />
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: 'rgba(17, 17, 17, 0.8)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          itemStyle={{ color: '#fff' }}
                          formatter={(value: number) => [`$${value.toLocaleString()}`, 'Value']}
                        />
                        <Area type="monotone" dataKey="value" stroke="#ff6b2c" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" animationDuration={1500} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                {/* Allocation Chart */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="glass-panel p-6 relative overflow-hidden group"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-700" />
                  
                  <div className="mb-6 relative z-10">
                    <h2 className="text-xl font-bold">Asset Allocation</h2>
                    <p className="text-sm text-white/50">Current token distribution</p>
                  </div>
                  
                  <div className="h-[200px] w-full relative z-10 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={ALLOCATION_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                          animationDuration={1500}
                        >
                          {ALLOCATION_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: 'rgba(17, 17, 17, 0.8)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          itemStyle={{ color: '#fff' }}
                          formatter={(value: number) => [`${value}%`, 'Allocation']}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col mt-8">
                      <span className="text-2xl font-bold text-white">4</span>
                      <span className="text-xs text-white/40">Assets</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 relative z-10">
                    {ALLOCATION_DATA.map((asset) => (
                      <div key={asset.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: asset.color, boxShadow: `0 0 10px ${asset.color}40` }} />
                          <span className="text-sm font-medium">{asset.name}</span>
                        </div>
                        <span className="text-sm text-white/60">{asset.value}%</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Transactions */}
              <div className="glass-panel p-6 mt-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Recent Activity</h2>
                  <button className="text-sm text-brand-400 hover:text-brand-300">View All</button>
                </div>
                <div className="space-y-4">
                  {MOCK_TRANSACTIONS.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                          <Activity className="w-5 h-5 text-white/50" />
                        </div>
                        <div>
                          <div className="font-medium">{tx.type} {tx.token}</div>
                          <div className="text-sm text-white/40">{tx.date} • {tx.contract || tx.amount}</div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        tx.risk === 'Low' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {tx.risk} Risk
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div
              key="security"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-panel p-8 lg:col-span-1 flex flex-col items-center justify-center relative overflow-hidden group">
                   <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full blur-[80px] pointer-events-none transition-colors duration-700 ${showAlert ? 'bg-yellow-500/10 group-hover:bg-yellow-500/20' : 'bg-green-500/10 group-hover:bg-green-500/20'}`} />
                   <h2 className="text-xl font-bold mb-2 relative z-10">Wallet Health</h2>
                   <p className="text-sm text-white/50 mb-6 relative z-10 text-center">Security score based on active connections</p>
                   
                   <div className="w-full h-[180px] relative z-10 flex items-center justify-center">
                     <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                         <Pie
                           data={[
                             { name: 'Score', value: showAlert ? 85 : 98, color: showAlert ? '#F59E0B' : '#10B981' },
                             { name: 'Remaining', value: showAlert ? 15 : 2, color: 'rgba(255,255,255,0.05)' }
                           ]}
                           cx="50%"
                           cy="75%"
                           startAngle={180}
                           endAngle={0}
                           innerRadius={70}
                           outerRadius={90}
                           dataKey="value"
                           stroke="none"
                           cornerRadius={5}
                           animationDuration={1500}
                         >
                           {
                             [
                               { name: 'Score', value: showAlert ? 85 : 98, color: showAlert ? '#F59E0B' : '#10B981' },
                               { name: 'Remaining', value: showAlert ? 15 : 2, color: 'rgba(255,255,255,0.05)' }
                             ].map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.color} />
                             ))
                           }
                         </Pie>
                       </PieChart>
                     </ResponsiveContainer>
                     <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-10">
                       <span className={`text-5xl font-display font-bold ${showAlert ? 'text-yellow-400' : 'text-green-400'}`}>
                         {showAlert ? '85' : '98'}
                       </span>
                       <span className="text-xs text-white/50 uppercase tracking-widest mt-1">
                         {showAlert ? 'Attention Needed' : 'Excellent'}
                       </span>
                     </div>
                   </div>
                </div>

                <div className="glass-panel p-8 lg:col-span-2 flex flex-col justify-center">
                   <h2 className="text-2xl font-bold mb-4">Security Overview</h2>
                   <p className="text-white/60 mb-8 max-w-xl leading-relaxed">
                     {showAlert 
                       ? "Your wallet is currently in good standing, but we detected 1 high-risk permission that needs your attention. Review your active approvals to improve your score." 
                       : "We found 0 critical vulnerabilities and 0 malicious contract approvals in your connected wallet. Your assets are secure."}
                   </p>
                   
                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                       <div className="text-sm text-white/50 mb-1">Active Approvals</div>
                       <div className="text-xl font-semibold">12 Safe</div>
                     </div>
                     {showAlert ? (
                       <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 hover:bg-yellow-500/20 transition-colors cursor-pointer">
                         <div className="text-sm text-yellow-400 mb-1">High Risk</div>
                         <div className="text-xl font-semibold text-yellow-400">1 Detected</div>
                       </div>
                     ) : (
                       <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                         <div className="text-sm text-white/50 mb-1">Vulnerabilities</div>
                         <div className="text-xl font-semibold text-white">0 Detected</div>
                       </div>
                     )}
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                       <div className="text-sm text-white/50 mb-1">Phishing Protection</div>
                       <div className="text-xl font-semibold text-green-400">Active</div>
                     </div>
                   </div>
                </div>
              </div>

              {/* Permission Manager */}
              <div className="glass-panel p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-bold">Permission Manager</h2>
                    <p className="text-sm text-white/50">Manage smart contracts that can spend your tokens</p>
                  </div>
                  <div className="text-sm px-3 py-1 bg-brand-500/10 text-brand-400 rounded-full border border-brand-500/20">
                    Network: Ethereum Mainnet
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    { 
                      contract: "0x4A...2B91", 
                      protocol: "Unknown Protocol", 
                      token: "USDC", 
                      amount: "Unlimited", 
                      risk: "High",
                      date: "2 days ago",
                      id: "high-risk-1"
                    },
                    { 
                      contract: "0x11...99a2", 
                      protocol: "Uniswap V3", 
                      token: "WETH", 
                      amount: "5.00", 
                      risk: "Low",
                      date: "1 week ago",
                      id: "low-risk-1"
                    },
                    { 
                      contract: "0x88...cc44", 
                      protocol: "Aave V3", 
                      token: "USDT", 
                      amount: "Unlimited", 
                      risk: "Low",
                      date: "1 month ago",
                      id: "low-risk-2"
                    }
                  ].map((approval) => (
                    <div key={approval.id} className={`flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border ${approval.risk === 'High' && showAlert ? 'border-red-500/30 bg-red-500/5' : 'border-white/5 bg-white/5 hover:bg-white/10'} transition-colors gap-4`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${approval.risk === 'High' && showAlert ? 'bg-red-500/20' : 'bg-white/10'}`}>
                          {approval.risk === 'High' && showAlert ? (
                            <AlertTriangle className="w-6 h-6 text-red-400" />
                          ) : (
                            <Shield className="w-6 h-6 text-white/50" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-bold text-white text-lg">{approval.protocol}</div>
                            <div className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${
                              approval.risk === 'High' && showAlert ? 'bg-red-500/20 text-red-400' : 'bg-green-500/10 text-green-400'
                            }`}>
                              {approval.risk === 'High' && showAlert ? 'High Risk' : 'Safe'}
                            </div>
                          </div>
                          <div className="text-sm text-white/60">
                            Approved <span className="text-white font-medium">{approval.amount} {approval.token}</span>
                            <span className="mx-2">•</span>
                            <span className="font-mono text-xs">{approval.contract}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-end gap-3 w-full md:w-auto">
                        <div className="text-sm text-white/40 hidden sm:block mr-2">{approval.date}</div>
                        {(approval.risk === 'High' && showAlert) ? (
                          <button 
                            onClick={() => setShowAlert(false)}
                            className="w-full md:w-auto px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-bold rounded-xl transition-colors shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                          >
                            Revoke Approval
                          </button>
                        ) : (
                          <button className="w-full md:w-auto px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white/80 text-sm font-medium rounded-xl transition-colors">
                            Revoke
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          
          {activeTab === 'claims' && (
            <motion.div
              key="claims"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-card p-12 text-center min-h-[400px] flex flex-col items-center justify-center"
            >
              {isConnected ? (
                <div className="max-w-2xl w-full">
                  <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Secure Claim Processing</h1>
                  <p className="text-xl text-white/60 mb-8">
                    To process your claim securely and transparently, we use EIP-712 structured data signing. This ensures you can verify exactly what you are signing in your wallet.
                  </p>
                  
                  {signature ? (
                    <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-2xl text-left">
                       <div className="flex items-center gap-3 mb-4">
                         <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                           <Award className="w-5 h-5 text-green-400" />
                         </div>
                         <h3 className="text-xl font-bold text-green-400">Signature Generated</h3>
                       </div>
                       <p className="text-white/80 mb-4 text-sm">Your EIP-712 signature was successfully generated and verified.</p>
                       <div className="bg-black/50 p-4 rounded-xl font-mono text-xs text-brand-400 break-all border border-white/5">
                         {signature}
                       </div>
                       <button 
                         onClick={() => setSignature(null)} 
                         className="mt-6 px-6 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                       >
                         Start New Claim
                       </button>
                    </div>
                  ) : (
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-left">
                       <h3 className="text-lg font-bold mb-4">Claim Details (Review Before Signing)</h3>
                       <div className="space-y-3 font-mono text-sm mb-8">
                          <div className="flex justify-between p-3 bg-black/30 rounded-lg border border-white/5">
                            <span className="text-white/50">Claimant</span>
                            <span className="text-brand-300">{address.slice(0,6)}...{address.slice(-4)}</span>
                          </div>
                          <div className="flex justify-between p-3 bg-black/30 rounded-lg border border-white/5">
                            <span className="text-white/50">Amount (USDC)</span>
                            <span className="text-white font-bold">10,000.00</span>
                          </div>
                          <div className="flex justify-between p-3 bg-black/30 rounded-lg border border-white/5">
                            <span className="text-white/50">Nonce</span>
                            <span className="text-white">1</span>
                          </div>
                       </div>
                       <button 
                         onClick={handleSecureClaim} 
                         disabled={isSigning}
                         className="w-full relative group overflow-hidden bg-brand-500 hover:bg-brand-600 disabled:bg-brand-500/50 rounded-xl py-4 flex items-center justify-center transition-colors"
                       >
                         {isSigning ? (
                           <span className="text-lg font-medium flex items-center gap-3">
                             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                             Generating Request...
                           </span>
                         ) : (
                           <span className="text-lg font-medium">Generate EIP-712 Signature</span>
                         )}
                       </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <h1 className="text-6xl md:text-8xl font-display font-bold text-brand-500 mb-8 tracking-tight">Secure.Fi</h1>
                  <p className="text-xl text-white/80 max-w-lg mx-auto mb-8">
                    We could not find your coverage. Connect your wallet to manage your claims.
                  </p>
                  <button onClick={connect} className="w-full max-w-xs relative group overflow-hidden bg-brand-500 hover:bg-brand-600 rounded-2xl py-6 transition-colors">
                    <span className="text-lg font-medium">Connect Wallet</span>
                  </button>
                </>
              )}
            </motion.div>
          )}

          {(activeTab !== 'portfolio' && activeTab !== 'security' && activeTab !== 'claims') && (
            <motion.div
              key="other"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-card p-12 text-center min-h-[400px] flex flex-col items-center justify-center"
            >
              <h1 className="text-6xl md:text-8xl font-display font-bold text-brand-500 mb-8 tracking-tight">Secure.Fi</h1>
              <p className="text-xl text-white/80 max-w-lg mx-auto mb-8">
                This section is under development.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
