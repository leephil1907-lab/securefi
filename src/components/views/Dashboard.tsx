import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '@/src/context/WalletContext';
import {
  LayoutDashboard, Shield, Wallet, Activity,
  FileText, Award, Settings, Bell, AlertTriangle, X,
  RefreshCw, CheckCircle, Clock, XCircle, Loader2
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import {
  fetchUserPlan, fetchUserClaims, purchasePlan, submitClaim,
  PLAN_NAMES, PLAN_COVERAGE, PLAN_PRICES, CONTRACT_ADDRESS
} from '@/src/lib/contract';

// ── Static chart data ────────────────────────────────────────────────────────

const PNL_DATA = [
  { date: 'Jan', value: 28000 }, { date: 'Feb', value: 32000 },
  { date: 'Mar', value: 31000 }, { date: 'Apr', value: 36000 },
  { date: 'May', value: 35000 }, { date: 'Jun', value: 41000 },
  { date: 'Jul', value: 45012 },
];

const ALLOCATION_DATA = [
  { name: 'ETH',  value: 45, color: '#627EEA' },
  { name: 'BTC',  value: 30, color: '#F7931A' },
  { name: 'USDC', value: 15, color: '#2775CA' },
  { name: 'SOL',  value: 10, color: '#14F195' },
];

const CLAIM_STATUS_LABELS: Record<number, { label: string; color: string; icon: React.ElementType }> = {
  0: { label: 'Pending',  color: 'text-yellow-400', icon: Clock },
  1: { label: 'Approved', color: 'text-green-400',  icon: CheckCircle },
  2: { label: 'Rejected', color: 'text-red-400',    icon: XCircle },
};

// ── Component ────────────────────────────────────────────────────────────────

export function DashboardView() {
  const { address, balance, isConnected, connect } = useWallet();

  const [activeTab, setActiveTab] = useState('portfolio');
  const [showAlert, setShowAlert] = useState(true);

  // Contract state
  const [plan, setPlan] = useState<any>(null);
  const [claims, setClaims] = useState<any[]>([]);
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [loadingClaims, setLoadingClaims] = useState(false);

  // Claim form
  const [claimAmount, setClaimAmount] = useState('');
  const [claimReason, setClaimReason] = useState('');
  const [submittingClaim, setSubmittingClaim] = useState(false);
  const [claimError, setClaimError] = useState('');
  const [claimSuccess, setClaimSuccess] = useState('');

  // Plan purchase
  const [buyingPlan, setBuyingPlan] = useState<number | null>(null);
  const [planError, setPlanError] = useState('');
  const [planSuccess, setPlanSuccess] = useState('');

  const contractConfigured = !!CONTRACT_ADDRESS;

  const loadPlan = useCallback(async () => {
    if (!address || !contractConfigured) return;
    setLoadingPlan(true);
    const p = await fetchUserPlan(address);
    setPlan(p);
    setLoadingPlan(false);
  }, [address, contractConfigured]);

  const loadClaims = useCallback(async () => {
    if (!address || !contractConfigured) return;
    setLoadingClaims(true);
    const c = await fetchUserClaims(address);
    setClaims(c);
    setLoadingClaims(false);
  }, [address, contractConfigured]);

  useEffect(() => {
    if (isConnected && address) {
      loadPlan();
      loadClaims();
    }
  }, [isConnected, address, loadPlan, loadClaims]);

  const handleBuyPlan = async (tier: 1 | 2 | 3) => {
    setPlanError(''); setPlanSuccess('');
    setBuyingPlan(tier);
    try {
      await purchasePlan(tier);
      setPlanSuccess(`${PLAN_NAMES[tier]} plan activated! Refreshing...`);
      await loadPlan();
    } catch (err: any) {
      setPlanError(err?.reason || err?.message || 'Transaction failed');
    } finally {
      setBuyingPlan(null);
    }
  };

  const handleSubmitClaim = async () => {
    setClaimError(''); setClaimSuccess('');
    if (!claimAmount || !claimReason) { setClaimError('Fill in all fields'); return; }
    setSubmittingClaim(true);
    try {
      const receipt = await submitClaim(claimAmount, claimReason);
      setClaimSuccess(`Claim submitted! Tx: ${receipt.hash.slice(0,10)}...`);
      setClaimAmount(''); setClaimReason('');
      await loadClaims();
    } catch (err: any) {
      setClaimError(err?.reason || err?.message || 'Transaction failed');
    } finally {
      setSubmittingClaim(false);
    }
  };

  const tabs = [
    { id: 'portfolio', label: 'Portfolio',  icon: LayoutDashboard },
    { id: 'security',  label: 'Security',   icon: Shield },
    { id: 'coverage',  label: 'Coverage',   icon: Wallet },
    { id: 'claims',    label: 'Claims',     icon: FileText },
  ];

  const planActive = plan?.isActive;
  const planTier   = plan?.tier ?? 0;
  const planExpiry = plan?.expiryTime ? new Date(plan.expiryTime * 1000).toLocaleDateString() : '—';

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
              {tab.id === 'coverage' && planActive && (
                <span className="ml-auto w-2 h-2 rounded-full bg-green-400" />
              )}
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

        {/* Contract status */}
        <div className="mt-8 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-white/40 mb-1">Contract</p>
          {contractConfigured ? (
            <p className="text-xs font-mono text-green-400 truncate">{CONTRACT_ADDRESS.slice(0,10)}...</p>
          ) : (
            <p className="text-xs text-yellow-400">Not configured</p>
          )}
          <p className="text-xs text-white/30 mt-1">Base Sepolia</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10">

        {/* Alert Banner */}
        <AnimatePresence>
          {showAlert && (
            <motion.div
              initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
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
                    Revoke this permission to prevent potential drain.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <button onClick={() => setShowAlert(false)} className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-bold rounded-xl transition-colors">
                  Revoke Now
                </button>
                <button onClick={() => setShowAlert(false)} className="p-2.5 text-white/50 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-display font-bold capitalize">{activeTab}</h1>
            <p className="text-white/50">
              {planActive ? `${PLAN_NAMES[planTier]} Plan • Expires ${planExpiry}` : 'No active coverage plan'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => { loadPlan(); loadClaims(); }} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all">
              <RefreshCw className="w-4 h-4" />
            </button>
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${planActive ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
              <div className={`w-2 h-2 rounded-full ${planActive ? 'bg-green-400' : 'bg-yellow-400'}`} />
              {planActive ? 'Protected' : 'Unprotected'}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">

          {/* ── PORTFOLIO TAB ── */}
          {activeTab === 'portfolio' && (
            <motion.div key="portfolio" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Wallet Balance', value: `${balance} ETH`, sub: 'Live from chain', color: 'text-green-400' },
                  { title: 'Coverage Limit',  value: planActive ? PLAN_COVERAGE[planTier] : 'No Plan', sub: planActive ? `${PLAN_NAMES[planTier]} Plan Active` : 'Purchase a plan', color: 'text-brand-400' },
                  { title: 'Active Claims',   value: claims.filter(c => c.status === 0).length.toString(), sub: `${claims.length} total claims`, color: 'text-white/50' },
                ].map((card, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6">
                    <h3 className="text-white/50 mb-2">{card.title}</h3>
                    <div className="text-3xl font-display font-bold mb-2">{card.value}</div>
                    <div className={`${card.color} text-sm`}>{card.sub}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                <div className="glass-panel p-6 lg:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold">Portfolio Performance</h2>
                      <p className="text-sm text-white/50">Historical profit & loss</p>
                    </div>
                  </div>
                  <div className="h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={PNL_DATA}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="date" stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} tickLine={false} axisLine={false} />
                        <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                        <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(17,17,17,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} formatter={(v: number) => [`$${v.toLocaleString()}`, 'Value']} />
                        <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass-panel p-6">
                  <h2 className="text-xl font-bold mb-1">Allocation</h2>
                  <p className="text-sm text-white/50 mb-6">Token distribution</p>
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={ALLOCATION_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={4} dataKey="value" stroke="none">
                          {ALLOCATION_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                        </Pie>
                        <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(17,17,17,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} formatter={(v: number) => [`${v}%`, 'Allocation']} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-2">
                    {ALLOCATION_DATA.map((a) => (
                      <div key={a.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: a.color }} />
                          <span className="text-sm">{a.name}</span>
                        </div>
                        <span className="text-sm text-white/50">{a.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── COVERAGE TAB ── */}
          {activeTab === 'coverage' && (
            <motion.div key="coverage" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">

              {/* Current plan status */}
              {loadingPlan ? (
                <div className="glass-panel p-8 flex items-center justify-center gap-3 text-white/50">
                  <Loader2 className="w-5 h-5 animate-spin" /> Loading plan from chain...
                </div>
              ) : planActive ? (
                <div className="glass-panel p-8 border-green-500/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-green-400">{PLAN_NAMES[planTier]} Plan Active</h2>
                      <p className="text-white/50">Expires {planExpiry} • Coverage up to {PLAN_COVERAGE[planTier]}</p>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm">Your wallet is protected. Submit a claim from the Claims tab if you experience a loss.</p>
                </div>
              ) : (
                <div className="glass-panel p-8 border-yellow-500/20 bg-yellow-500/5">
                  <div className="flex items-center gap-4">
                    <AlertTriangle className="w-8 h-8 text-yellow-400" />
                    <div>
                      <h2 className="text-xl font-bold text-yellow-400">No Active Coverage</h2>
                      <p className="text-white/50">Purchase a plan below to protect your assets on Base Sepolia.</p>
                    </div>
                  </div>
                </div>
              )}

              {planError && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{planError}</div>}
              {planSuccess && <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">{planSuccess}</div>}

              {/* Plan cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {([
                  { tier: 1, name: 'Basic',      price: PLAN_PRICES[1], coverage: PLAN_COVERAGE[1], perks: ['Wallet monitoring', '$5,000 coverage', '30 day term'] },
                  { tier: 2, name: 'Pro',        price: PLAN_PRICES[2], coverage: PLAN_COVERAGE[2], perks: ['Everything in Basic', '$50,000 coverage', 'Priority claims', 'Permission alerts'] },
                  { tier: 3, name: 'Enterprise', price: PLAN_PRICES[3], coverage: PLAN_COVERAGE[3], perks: ['Everything in Pro', '$500,000 coverage', 'Dedicated support', 'API access'] },
                ] as const).map((p) => {
                  const isCurrentPlan = planTier === p.tier && planActive;
                  return (
                    <div key={p.tier} className={`glass-card p-6 flex flex-col ${p.tier === 2 ? 'border-brand-500/30 bg-brand-500/5' : ''}`}>
                      {p.tier === 2 && <span className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-3">Most Popular</span>}
                      <h3 className="text-xl font-bold mb-1">{p.name}</h3>
                      <div className="text-3xl font-display font-bold mb-1">{p.price} ETH<span className="text-sm text-white/40 font-normal">/30d</span></div>
                      <p className="text-sm text-white/50 mb-6">Up to {p.coverage}</p>
                      <ul className="space-y-2 mb-8 flex-1">
                        {p.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2 text-sm text-white/70">
                            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={() => handleBuyPlan(p.tier as 1 | 2 | 3)}
                        disabled={!!buyingPlan || isCurrentPlan || !contractConfigured}
                        className={`w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                          isCurrentPlan
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20 cursor-default'
                            : p.tier === 2
                            ? 'bg-brand-500 hover:bg-brand-600 text-white disabled:opacity-50'
                            : 'bg-white/10 hover:bg-white/20 text-white disabled:opacity-50'
                        }`}
                      >
                        {buyingPlan === p.tier ? <><Loader2 className="w-4 h-4 animate-spin" /> Confirming...</> :
                         isCurrentPlan ? <><CheckCircle className="w-4 h-4" /> Active</> :
                         !contractConfigured ? 'Contract not deployed' :
                         `Get ${p.name}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ── CLAIMS TAB ── */}
          {activeTab === 'claims' && (
            <motion.div key="claims" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">

              {/* Submit claim form */}
              {planActive ? (
                <div className="glass-panel p-8">
                  <h2 className="text-2xl font-bold mb-2">Submit a Claim</h2>
                  <p className="text-white/50 text-sm mb-6">Max coverage: {PLAN_COVERAGE[planTier]} • Plan expires {planExpiry}</p>

                  {claimError   && <div className="mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{claimError}</div>}
                  {claimSuccess && <div className="mb-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">{claimSuccess}</div>}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-white/60 mb-2">Claim Amount (in ETH equivalent)</label>
                      <input
                        type="number"
                        placeholder="e.g. 0.5"
                        value={claimAmount}
                        onChange={(e) => setClaimAmount(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-brand-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/60 mb-2">Reason for Claim</label>
                      <textarea
                        rows={3}
                        placeholder="Describe the incident (e.g. phishing attack, contract exploit...)"
                        value={claimReason}
                        onChange={(e) => setClaimReason(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-brand-500/50 resize-none"
                      />
                    </div>
                    <button
                      onClick={handleSubmitClaim}
                      disabled={submittingClaim}
                      className="w-full py-4 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      {submittingClaim ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting to chain...</> : 'Submit Claim'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="glass-panel p-8 text-center">
                  <Shield className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <h2 className="text-xl font-bold mb-2">No Active Coverage</h2>
                  <p className="text-white/50 mb-6">You need an active plan to submit claims.</p>
                  <button onClick={() => setActiveTab('coverage')} className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-medium rounded-xl transition-colors">
                    View Plans
                  </button>
                </div>
              )}

              {/* Claims history */}
              <div className="glass-panel p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Claim History</h2>
                  <button onClick={loadClaims} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                {loadingClaims ? (
                  <div className="flex items-center justify-center gap-3 py-10 text-white/40">
                    <Loader2 className="w-5 h-5 animate-spin" /> Loading from chain...
                  </div>
                ) : claims.length === 0 ? (
                  <div className="text-center py-10 text-white/30">
                    <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p>No claims found on chain</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {claims.map((claim) => {
                      const statusInfo = CLAIM_STATUS_LABELS[claim.status];
                      const StatusIcon = statusInfo.icon;
                      return (
                        <div key={claim.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                              <Activity className="w-5 h-5 text-white/50" />
                            </div>
                            <div>
                              <div className="font-medium">Claim #{claim.id}</div>
                              <div className="text-sm text-white/40 truncate max-w-xs">{claim.reason}</div>
                              <div className="text-xs text-white/30 mt-0.5">{new Date(claim.timestamp * 1000).toLocaleDateString()}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`flex items-center gap-1.5 text-sm font-medium ${statusInfo.color}`}>
                              <StatusIcon className="w-4 h-4" />
                              {statusInfo.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ── SECURITY TAB ── */}
          {activeTab === 'security' && (
            <motion.div key="security" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6">
                  <p className="text-white/50 text-sm mb-1">Wallet Health</p>
                  <div className={`text-4xl font-bold ${showAlert ? 'text-yellow-400' : 'text-green-400'}`}>{showAlert ? '85' : '98'}/100</div>
                  <p className="text-xs text-white/40 mt-1">{showAlert ? 'Attention needed' : 'Excellent'}</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-white/50 text-sm mb-1">Active Approvals</p>
                  <div className="text-4xl font-bold">12</div>
                  <p className="text-xs text-white/40 mt-1">Safe contracts</p>
                </div>
                <div className="glass-card p-6">
                  <p className="text-white/50 text-sm mb-1">High Risk</p>
                  <div className={`text-4xl font-bold ${showAlert ? 'text-red-400' : 'text-green-400'}`}>{showAlert ? '1' : '0'}</div>
                  <p className="text-xs text-white/40 mt-1">Detected</p>
                </div>
              </div>
              <div className="glass-panel p-6">
                <h2 className="text-xl font-bold mb-4">Permission Manager</h2>
                <div className="space-y-3">
                  {[
                    { contract: '0x4A...2B91', protocol: 'Unknown Protocol', token: 'USDC', amount: 'Unlimited', risk: 'High' },
                    { contract: '0x11...99a2', protocol: 'Uniswap V3',       token: 'WETH', amount: '5.00',       risk: 'Low' },
                    { contract: '0x88...cc44', protocol: 'Aave V3',          token: 'USDT', amount: 'Unlimited',  risk: 'Low' },
                  ].map((a) => (
                    <div key={a.contract} className={`flex items-center justify-between p-4 rounded-xl border ${a.risk === 'High' && showAlert ? 'bg-red-500/5 border-red-500/20' : 'bg-white/5 border-white/5'}`}>
                      <div>
                        <div className="font-medium">{a.protocol}</div>
                        <div className="text-sm text-white/40">{a.amount} {a.token} • <span className="font-mono text-xs">{a.contract}</span></div>
                      </div>
                      {a.risk === 'High' && showAlert ? (
                        <button onClick={() => setShowAlert(false)} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-xl">Revoke</button>
                      ) : (
                        <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/60 text-xs rounded-xl">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
