import { useState, useEffect } from 'react';
import { Activity, Radio, Signal, Cpu } from 'lucide-react';

export function FluidMotionMetadata() {
  const [stats, setStats] = useState({
    bandwidth: 12.4, // Mbps
    codec: 'AV1',
    fps: 60,
    packetLoss: 0.01, // %
    latency: 18, // ms
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        bandwidth: Math.max(5, Math.min(25, prev.bandwidth + (Math.random() * 2 - 1))),
        fps: Math.random() > 0.9 ? 59 : 60,
        packetLoss: Math.max(0, Math.min(0.5, prev.packetLoss + (Math.random() * 0.05 - 0.02))),
        latency: Math.max(10, Math.min(40, prev.latency + Math.floor(Math.random() * 5 - 2))),
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden mt-8">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent pointer-events-none" />
      <div className="flex items-center gap-2 mb-6 text-slate-300 relative">
        <Radio className="w-5 h-5 text-rose-400" />
        <h3 className="font-semibold text-sm">VDO4N6 Telemetry Stream</h3>
        <div className="ml-auto flex items-center gap-2">
           <span className="relative flex h-2 w-2">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
             <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
           </span>
           <span className="text-[10px] uppercase font-bold text-rose-500 tracking-wider">Live</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 flex flex-col items-center justify-center text-center shadow-inner">
          <Activity className="w-5 h-5 text-emerald-400 mb-3" />
          <span className="text-2xl font-bold text-white mb-1 tracking-tight">{stats.bandwidth.toFixed(1)}</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Mbps Downlink</span>
        </div>
        
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 flex flex-col items-center justify-center text-center shadow-inner">
          <Cpu className="w-5 h-5 text-purple-400 mb-3" />
          <span className="text-2xl font-bold text-white mb-1 tracking-tight">{stats.codec}</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">{stats.fps} FPS Render</span>
        </div>
        
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 flex flex-col items-center justify-center text-center shadow-inner">
          <Signal className={`w-5 h-5 mb-3 ${stats.packetLoss > 0.2 ? 'text-amber-400' : 'text-emerald-400'}`} />
          <span className="text-2xl font-bold text-white mb-1 tracking-tight">{stats.packetLoss.toFixed(2)}%</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Packet Loss</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 flex flex-col items-center justify-center text-center shadow-inner">
          <Radio className="w-5 h-5 text-blue-400 mb-3" />
          <span className="text-2xl font-bold text-white mb-1 tracking-tight">{stats.latency}</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Ping (ms)</span>
        </div>
      </div>
    </div>
  );
}
