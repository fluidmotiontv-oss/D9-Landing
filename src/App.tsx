/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Clock, Activity, MonitorPlay, Infinity, Palette, Shield, Fingerprint, Cpu, Loader2, ShieldCheck, Key } from 'lucide-react';

export default function App() {
  const [identityStatus, setIdentityStatus] = useState<'intro' | 'generating' | 'success' | 'complete'>('intro');
  const [identity, setIdentity] = useState<{ did: string, agent: string } | null>(null);

  const generateIdentity = () => {
    setIdentityStatus('generating');
    setTimeout(() => {
      setIdentity({
        did: 'did:sov:' + Array.from({length: 12}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        agent: 'AEGIS-' + Math.floor(1000 + Math.random() * 9000)
      });
      setIdentityStatus('success');
      setTimeout(() => {
        setIdentityStatus('complete');
      }, 2500);
    }, 3000);
  };

  if (identityStatus !== 'complete') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 items-center justify-center p-4 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl overflow-hidden relative">
            
            {/* Intro State */}
            {identityStatus === 'intro' && (
              <div className="flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/25">
                  <Fingerprint className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-3">Aegis Agent Generator</h1>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Welcome to Dragon 9. Before proceeding, you must provision your 
                  Sovereign Digital ID. This cryptographically secure identity is purely 
                  for your use and benefit across the ecosystem.
                </p>
                <button 
                  onClick={generateIdentity}
                  className="w-full py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition-all shadow-lg shadow-indigo-500/25 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Cpu className="w-5 h-5" />
                  Initialize Aegis Agent
                </button>
              </div>
            )}

            {/* Generating State */}
            {identityStatus === 'generating' && (
              <div className="flex flex-col items-center text-center py-6 animate-in fade-in duration-300">
                <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-6" />
                <h2 className="text-lg font-semibold text-white mb-2">Provisioning Identity...</h2>
                <div className="space-y-2 text-xs font-mono text-slate-500">
                  <p className="animate-pulse">Initializing Aegis node...</p>
                  <p className="animate-pulse delay-75">Generating cryptographic keypair...</p>
                  <p className="animate-pulse delay-150">Securing Sovereign protocol...</p>
                </div>
              </div>
            )}

            {/* Success State */}
            {identityStatus === 'success' && identity && (
              <div className="flex flex-col items-center text-center animate-in zoom-in duration-500">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20">
                  <ShieldCheck className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Identity Secured</h2>
                <p className="text-slate-400 text-sm mb-6">Your Sovereign Digital ID has been minted.</p>
                
                <div className="w-full bg-slate-950 rounded-xl p-4 border border-slate-800 text-left space-y-3 mb-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-1">Agent Identifier</span>
                    <div className="text-sm font-mono text-emerald-400 flex items-center gap-2">
                      <Cpu className="w-4 h-4" />
                      {identity.agent}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-1">Sovereign Key (DID)</span>
                    <div className="text-sm font-mono text-slate-300 flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      {identity.did}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 animate-in fade-in duration-700">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Infinity className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Dragon 9
            </h1>
          </div>
          
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            <a href="#synchronise" className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Synchronise Time
            </a>
            <a href="#harmony" className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Harmony Exchange
            </a>
            <a href="#horizon" className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-2">
              <Infinity className="w-4 h-4" />
              Horizon Engine
            </a>
            <a href="#fluidmotion" className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-2">
              <MonitorPlay className="w-4 h-4" />
              Fluid Motion TV
            </a>
            <a href="#creativesweet" className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Creative Sweet
            </a>
            <a href="#sovereignisp" className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Sovereign ISP
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {identity && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 shadow-inner">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono text-slate-300">{identity.agent}</span>
              </div>
            )}
            <button className="lg:hidden p-2 text-slate-400 hover:text-white">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex flex-col gap-12">
        <section className="text-center py-20 flex flex-col items-center justify-center bg-slate-900/50 rounded-3xl border border-slate-800/50 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Welcome to the <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Dragon 9</span> Core
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Integrating Synchronise Time, Harmony Exchange, Horizon Engine, Fluid Motion TV, Creative Sweet, and Sovereign ISP into a unified, high-performance ecosystem.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition-all shadow-lg shadow-indigo-500/25 active:scale-95 cursor-pointer">
              Initialize System
            </button>
            <button className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-all border border-slate-700 active:scale-95 cursor-pointer">
              View Diagnostics
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-start group cursor-pointer">
             <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <Clock className="w-6 h-6 text-blue-400" />
             </div>
             <h3 className="text-lg font-semibold text-white mb-2">Synchronise Time</h3>
             <p className="text-sm text-slate-400">Temporal alignment and chronosync protocols.</p>
           </div>
           
           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-start group cursor-pointer">
             <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <Activity className="w-6 h-6 text-emerald-400" />
             </div>
             <h3 className="text-lg font-semibold text-white mb-2">Harmony Exchange</h3>
             <p className="text-sm text-slate-400">Data harmonization and cross-network routing.</p>
           </div>

           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-start group cursor-pointer">
             <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <Infinity className="w-6 h-6 text-purple-400" />
             </div>
             <h3 className="text-lg font-semibold text-white mb-2">Horizon Engine</h3>
             <p className="text-sm text-slate-400">Next-gen rendering and computational core.</p>
           </div>

           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-start group cursor-pointer">
             <div className="w-12 h-12 rounded-lg bg-rose-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <MonitorPlay className="w-6 h-6 text-rose-400" />
             </div>
             <h3 className="text-lg font-semibold text-white mb-2">Fluid Motion TV</h3>
             <p className="text-sm text-slate-400">High-fidelity broadcast and media streaming.</p>
           </div>

           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-start group cursor-pointer">
             <div className="w-12 h-12 rounded-lg bg-fuchsia-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <Palette className="w-6 h-6 text-fuchsia-400" />
             </div>
             <h3 className="text-lg font-semibold text-white mb-2">Creative Sweet</h3>
             <p className="text-sm text-slate-400">Advanced design and content creation tools.</p>
           </div>

           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-start group cursor-pointer">
             <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
               <Shield className="w-6 h-6 text-cyan-400" />
             </div>
             <h3 className="text-lg font-semibold text-white mb-2">Sovereign ISP</h3>
             <p className="text-sm text-slate-400">Decentralized, secure internet service routing.</p>
           </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Infinity className="w-5 h-5 text-indigo-500" />
            <span className="text-slate-300 font-medium text-sm">Dragon 9 Ecosystem</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Fluid Motion TV. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors text-sm">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors text-sm">Terms</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors text-sm">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
