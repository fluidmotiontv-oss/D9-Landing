/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import { Clock, Activity, MonitorPlay, Infinity, Palette, Shield, Fingerprint, Cpu, Loader2, ShieldCheck, Key, ArrowLeft, Terminal, Server, Mic, MicOff, Plus, Wrench, RotateCcw } from 'lucide-react';
import aegisAvatar from './assets/images/aegis_agent_avatar_1788479900640.jpg';
import { FluidMotionMetadata } from './components/FluidMotionMetadata';

const MODULES = [
  { id: 'synchronise', name: 'Synchronise Time', desc: 'Temporal alignment and chronosync protocols.', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { id: 'harmony', name: 'Harmony Exchange', desc: 'Data harmonization and cross-network routing.', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { id: 'horizon', name: 'Horizon Engine', desc: 'Next-gen rendering and computational core.', icon: Infinity, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { id: 'fluidmotion', name: 'Fluid Motion TV', desc: 'High-fidelity broadcast and media streaming.', icon: MonitorPlay, color: 'text-rose-400', bg: 'bg-rose-500/10' },
  { id: 'creativesweet', name: 'Creative Sweet', desc: 'Advanced design and content creation tools.', icon: Palette, color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10' },
  { id: 'sovereignisp', name: 'Sovereign ISP', desc: 'Decentralized, secure internet service routing.', icon: Shield, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
];

export default function App() {
  const [identityStatus, setIdentityStatus] = useState<'intro' | 'generating' | 'success' | 'complete'>('intro');
  const [identity, setIdentity] = useState<{ did: string, agent: string } | null>(null);
  const [activeModule, setActiveModule] = useState<typeof MODULES[0] | null>(null);
  const [systemLogs, setSystemLogs] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isFabOpen, setIsFabOpen] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [moduleStatuses, setModuleStatuses] = useState<Record<string, 'online' | 'syncing' | 'offline'>>(() => {
    return MODULES.reduce((acc, mod) => ({ ...acc, [mod.id]: 'online' }), {});
  });
  const [networkData, setNetworkData] = useState(() => 
    Array.from({ length: 20 }, (_, i) => ({ time: i, value: Math.floor(Math.random() * 40) + 60 }))
  );

  useEffect(() => {
    if (identityStatus !== 'complete') return;
    const interval = setInterval(() => {
      setNetworkData(prev => {
        const next = [...prev.slice(1), { time: prev[prev.length - 1].time + 1, value: Math.floor(Math.random() * 40) + 60 }];
        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [identityStatus]);

  useEffect(() => {
    // Check if identity was already generated in a previous session
    const savedIdentity = localStorage.getItem('dragon9_aegis_identity');
    if (savedIdentity) {
      setIdentity(JSON.parse(savedIdentity));
      setIdentityStatus('complete');
    }
  }, []);

  useEffect(() => {
    if (identityStatus !== 'complete') return;
    
    // Simulate real-time network connectivity pings
    const interval = setInterval(() => {
      setModuleStatuses(prev => {
        const next = { ...prev };
        // Randomly pick one module to 'sync' briefly
        if (Math.random() > 0.6) {
          const randomMod = MODULES[Math.floor(Math.random() * MODULES.length)].id;
          next[randomMod] = 'syncing';
          
          // Automatically set back to online after a short delay
          setTimeout(() => {
            setModuleStatuses(curr => ({ ...curr, [randomMod]: 'online' }));
          }, 1500 + Math.random() * 2000);
        }
        return next;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, [identityStatus]);

  useEffect(() => {
    if (identityStatus !== 'complete') return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key;
      
      // Handle Numpad 1-6 or standard number row 1-6
      if (['1', '2', '3', '4', '5', '6'].includes(key)) {
        const index = parseInt(key) - 1;
        if (MODULES[index]) {
          setActiveModule(MODULES[index]);
          addLog(`Keyboard command: Opened ${MODULES[index].name} (Key: ${key})`);
        }
      }

      // Handle returning to core
      if ((key === 'Escape' || key === 'Backspace') && activeModule) {
        setActiveModule(null);
        addLog(`Keyboard command: Returned to Core (Key: ${key})`);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [identityStatus, activeModule]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (isListening) {
        addLog("Voice control not supported in this browser.");
        setIsListening(false);
      }
      return;
    }

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const lastResultIndex = event.results.length - 1;
        const transcript = event.results[lastResultIndex][0].transcript.toLowerCase();
        
        setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] Voice heard: "${transcript}"`, ...prev].slice(0, 10));

        let matched = false;
        for (const mod of MODULES) {
          if (transcript.includes(mod.name.toLowerCase()) || transcript.includes(mod.id.toLowerCase())) {
            setActiveModule(mod);
            setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] Voice command: Opened ${mod.name}`, ...prev].slice(0, 10));
            matched = true;
            break;
          }
        }

        if (!matched && (transcript.includes('core') || transcript.includes('home') || transcript.includes('dashboard') || transcript.includes('return') || transcript.includes('back'))) {
           setActiveModule(null);
           setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] Voice command: Returned to Core`, ...prev].slice(0, 10));
        }
      };
      
      recognition.onerror = (event: any) => {
         if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
           setIsListening(false);
           setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] Voice control access denied.`, ...prev].slice(0, 10));
         }
      };

      recognition.onend = () => {
         // Auto-restart if it stopped but state says we are listening
         if (isListening) {
           try {
             recognitionRef.current?.start();
           } catch(e) {}
         }
      };

      recognitionRef.current = recognition;
    }

    if (isListening) {
      try {
        recognitionRef.current.start();
        setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] Voice control activated. Listening for commands...`, ...prev].slice(0, 10));
      } catch (e) {
        // Already started
      }
    } else {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Already stopped
      }
    }
  }, [isListening]);

  const generateIdentity = () => {
    setIdentityStatus('generating');
    setTimeout(() => {
      const newIdentity = {
        did: 'did:sov:' + Array.from({length: 12}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        agent: 'AEGIS-' + Math.floor(1000 + Math.random() * 9000)
      };
      setIdentity(newIdentity);
      localStorage.setItem('dragon9_aegis_identity', JSON.stringify(newIdentity));
      setIdentityStatus('success');
      setTimeout(() => {
        setIdentityStatus('complete');
        addLog("Aegis Agent Node connected. Network integrity at 100%.");
      }, 2500);
    }, 3000);
  };

  const addLog = (msg: string) => {
    setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));
  };

  const handleInitializeSystem = () => {
    addLog("System Core initialized. All sub-routines online.");
    alert("Dragon 9 System Initialized Successfully.");
  };

  const handleViewDiagnostics = () => {
    addLog("Running diagnostics... Core stable. Packet loss: 0%.");
  };

  const handleSystemReset = () => {
    setIsFabOpen(false);
    localStorage.removeItem('dragon9_aegis_identity');
    setIdentity(null);
    setIdentityStatus('intro');
    setSystemLogs([]);
  };

  const handleQuickDiagnostics = () => {
    setIsFabOpen(false);
    addLog("Running Quick Diagnostics... All systems nominal.");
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
                <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center mb-6 border-2 border-emerald-500/30 overflow-hidden shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <img src={aegisAvatar} alt="Aegis Avatar" className="w-full h-full object-cover" />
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
            <div 
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 cursor-pointer"
              onClick={() => setActiveModule(null)}
            >
              <Infinity className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:block">
              Dragon 9
            </h1>
          </div>
          
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            {MODULES.map(mod => {
              const Icon = mod.icon;
              return (
                <button 
                  key={mod.id}
                  onClick={() => setActiveModule(mod)}
                  className={`text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                    activeModule?.id === mod.id ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden xl:inline">{mod.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsListening(!isListening)}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                isListening 
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.3)] animate-pulse' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
              title={isListening ? "Disable Voice Control" : "Enable Voice Control"}
            >
              {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            {identity && (
              <div 
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 shadow-inner cursor-help"
                title={`DID: ${identity.did}`}
              >
                <img src={aegisAvatar} alt="Aegis Avatar" className="w-5 h-5 rounded-full border border-emerald-500/30 object-cover" />
                <span className="text-xs font-mono text-slate-300">{identity.agent}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex flex-col gap-12 relative">
        
        {activeModule ? (
          // Active Module View
          <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
            <button 
              onClick={() => setActiveModule(null)}
              className="mb-8 flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Return to Core
              <span className="ml-2 px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono border border-slate-700 opacity-50">ESC</span>
            </button>
            
            <div className="bg-slate-900/50 border border-slate-800/50 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-white/5 to-transparent blur-3xl rounded-full pointer-events-none" />
              
              <div className="flex items-center gap-6 mb-12">
                <div className={`w-20 h-20 rounded-2xl ${activeModule.bg} flex items-center justify-center border border-white/5 shadow-inner`}>
                  <activeModule.icon className={`w-10 h-10 ${activeModule.color}`} />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">{activeModule.name}</h2>
                  <p className="text-slate-400 text-lg">{activeModule.desc}</p>
                </div>
              </div>
              
              <div className="flex-grow rounded-2xl bg-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent" />
                <activeModule.icon className="w-16 h-16 text-slate-800 mb-6" />
                <h3 className="text-xl font-semibold text-slate-300 mb-2">Module Sandboxed</h3>
                <p className="text-slate-500 max-w-md">
                  The {activeModule.name} interface is running in a secured Sovereign enclave. 
                  Incoming data streams have been established for {identity?.agent}.
                </p>
                <div className="mt-8 flex gap-4">
                  <button className="px-6 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors font-medium text-sm cursor-pointer">
                    Configure Stream
                  </button>
                  <button className="px-6 py-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors font-medium text-sm cursor-pointer">
                    View Logs
                  </button>
                </div>
              </div>
              {activeModule.id === 'fluidmotion' && <FluidMotionMetadata />}
            </div>
          </div>
        ) : (
          // Core Dashboard View
          <div className="animate-in fade-in duration-500 flex flex-col gap-12">
            <section className="text-center py-20 flex flex-col items-center justify-center bg-slate-900/50 rounded-3xl border border-slate-800/50 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
                Welcome to the <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Dragon 9</span> Core
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                Integrating Synchronise Time, Harmony Exchange, Horizon Engine, Fluid Motion TV, Creative Sweet, and Sovereign ISP into a unified, high-performance ecosystem.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={handleInitializeSystem}
                  className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition-all shadow-lg shadow-indigo-500/25 active:scale-95 cursor-pointer"
                >
                  Initialize System
                </button>
                <button 
                  onClick={handleViewDiagnostics}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-all border border-slate-700 active:scale-95 cursor-pointer"
                >
                  View Diagnostics
                </button>
              </div>
            </section>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {MODULES.map((mod, index) => {
                const Icon = mod.icon;
                return (
                  <motion.button 
                    key={mod.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => {
                      setActiveModule(mod);
                      addLog(`Accessed module: ${mod.name}`);
                    }}
                    className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-1 flex flex-col items-start group cursor-pointer text-left shadow-lg relative overflow-hidden"
                  >
                    <div className="absolute top-4 right-4 w-6 h-6 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-mono text-slate-500 opacity-50 group-hover:opacity-100 transition-opacity">
                      {index + 1}
                    </div>
                    <div className={`w-12 h-12 rounded-lg ${mod.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${mod.color}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{mod.name}</h3>
                    <p className="text-sm text-slate-400">{mod.desc}</p>
                  </motion.button>
                );
              })}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* System Terminal */}
              <div className="lg:col-span-2 rounded-2xl bg-slate-950 border border-slate-800 p-6 shadow-inner min-h-[250px] flex flex-col">
                <div className="flex items-center gap-2 mb-4 text-slate-400">
                  <Terminal className="w-5 h-5" />
                  <h3 className="font-semibold text-sm">System Terminal</h3>
                </div>
                {systemLogs.length === 0 ? (
                  <div className="flex-grow flex items-center justify-center text-slate-600 font-mono text-xs">
                    Awaiting input...
                  </div>
                ) : (
                  <div className="space-y-2 font-mono text-xs flex-grow overflow-y-auto">
                    {systemLogs.map((log, i) => (
                      <div key={i} className="text-emerald-400/80">
                        {log}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* System Status Widget */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 shadow-inner min-h-[250px] flex flex-col">
                <div className="flex items-center gap-2 mb-6 text-slate-400">
                  <Server className="w-5 h-5" />
                  <h3 className="font-semibold text-sm">Network Integrity</h3>
                </div>
                
                <div className="h-24 mb-6 -ml-4 select-none">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={networkData}>
                      <YAxis domain={[0, 100]} hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem', fontSize: '12px' }}
                        itemStyle={{ color: '#34d399' }}
                        labelStyle={{ display: 'none' }}
                        cursor={{ stroke: '#334155', strokeWidth: 1, strokeDasharray: '3 3' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#34d399" 
                        strokeWidth={2} 
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4 flex-grow">
                  {MODULES.map(mod => {
                    const status = moduleStatuses[mod.id];
                    return (
                      <div key={mod.id} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-300">{mod.name}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] uppercase font-bold tracking-wider ${
                            status === 'online' ? 'text-emerald-500' : 'text-amber-500'
                          }`}>
                            {status}
                          </span>
                          <span className="relative flex h-2.5 w-2.5">
                            {status === 'online' && (
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            )}
                            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                              status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'
                            }`}></span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* FAB */}
            <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
              {isFabOpen && (
                <div className="animate-in slide-in-from-bottom-2 fade-in duration-200 flex flex-col gap-2 mb-2">
                  <button
                    onClick={handleQuickDiagnostics}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors shadow-lg whitespace-nowrap text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
                  >
                    <Wrench className="w-4 h-4 text-emerald-400" />
                    Quick Diagnostics
                  </button>
                  <button
                    onClick={handleSystemReset}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors shadow-lg whitespace-nowrap text-sm font-medium text-slate-300 hover:text-rose-400 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-rose-400" />
                    System Reset
                  </button>
                </div>
              )}
              <button
                onClick={() => setIsFabOpen(!isFabOpen)}
                className={`p-4 rounded-full shadow-2xl transition-all duration-300 cursor-pointer ${
                  isFabOpen 
                    ? 'bg-slate-800 rotate-45 text-white' 
                    : 'bg-indigo-500 hover:bg-indigo-600 text-white hover:scale-105 active:scale-95'
                }`}
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Infinity className="w-5 h-5 text-indigo-500" />
            <span className="text-slate-300 font-medium text-sm">Dragon 9 Ecosystem</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Fluid Motion TV. All rights reserved.
          </p>
          <div className="flex gap-4">
            <button className="text-slate-500 hover:text-slate-300 transition-colors text-sm cursor-pointer">Privacy</button>
            <button className="text-slate-500 hover:text-slate-300 transition-colors text-sm cursor-pointer">Terms</button>
            <button className="text-slate-500 hover:text-slate-300 transition-colors text-sm cursor-pointer">Status</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
