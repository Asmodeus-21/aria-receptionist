import React, { useEffect, useState } from 'react';
import { X, Mic, PhoneOff, SignalHigh } from 'lucide-react';
import { Waveform } from './Waveform';
import { startElevenLabsSession, stopElevenLabsSession } from '../services/elevenLabsService';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected'>('idle');
  const [volume, setVolume] = useState(0);
  
  // Cleanup on unmount or close
  useEffect(() => {
    if (!isOpen && status !== 'idle') {
      handleDisconnect();
    }
  }, [isOpen]);

  const handleConnect = async () => {
    try {
      setStatus('connecting');
      await startElevenLabsSession((vol) => {
        setVolume(vol);
      });
      setStatus('connected');
    } catch (error) {
      console.error("Failed to connect live session", error);
      setStatus('idle');
    }
  };

  const handleDisconnect = () => {
    stopElevenLabsSession();
    setStatus('idle');
    setVolume(0);
  };

  const handleClose = () => {
      handleDisconnect();
      onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col items-center text-center">
        
        {/* Header Actions */}
        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-20">
             <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 backdrop-blur-md border border-slate-700">
                <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`}></div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    {status === 'connected' ? 'Live Agent' : 'Offline'}
                </span>
             </div>
             <button 
                onClick={handleClose}
                className="p-2 rounded-full bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
             >
                <X size={18} />
             </button>
        </div>

        {/* Main Visualizer Area */}
        <div className="w-full h-96 bg-gradient-to-b from-slate-900 via-indigo-950/20 to-slate-900 flex flex-col items-center justify-center relative">
            
            {/* Background Glow */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] transition-all duration-700 ${
                status === 'connected' ? 'opacity-100 scale-110' : 'opacity-0 scale-75'
            }`}></div>

            {/* Central Visual */}
            <div className="relative z-10 flex flex-col items-center gap-8">
                <div className="relative">
                    {/* Ring Animations */}
                    {status === 'connected' && (
                        <>
                            <div className="absolute inset-0 rounded-full border border-indigo-500/30 animate-ping opacity-20"></div>
                            <div className="absolute -inset-4 rounded-full border border-indigo-500/10 animate-pulse"></div>
                        </>
                    )}
                    
                    {/* Avatar / Visualizer Container */}
                    <div className="w-32 h-32 rounded-full bg-slate-800 border border-slate-700 shadow-2xl shadow-indigo-500/20 flex items-center justify-center overflow-hidden relative">
                         {status === 'connected' ? (
                             <Waveform level={volume} />
                         ) : (
                             <SignalHigh className="text-slate-600 w-12 h-12" />
                         )}
                    </div>
                </div>

                <div className="space-y-2">
                    <h3 className="text-white text-xl font-bold tracking-tight">
                        {status === 'connected' ? 'Aria is listening...' : 'Experience Aria'}
                    </h3>
                    <p className="text-slate-400 text-sm max-w-[200px] mx-auto">
                        {status === 'connected' 
                            ? 'Speak naturally. Aria is ready to help.' 
                            : 'Start a live conversation to see the AI agent in action.'}
                    </p>
                </div>
            </div>
        </div>

        {/* Footer Controls */}
        <div className="w-full p-6 bg-slate-900 border-t border-slate-800">
            {status === 'idle' ? (
                <button 
                    onClick={handleConnect}
                    className="w-full py-4 rounded-full bg-white text-slate-900 font-bold text-lg hover:bg-indigo-50 hover:shadow-lg hover:shadow-indigo-500/20 transition-all transform active:scale-95 flex items-center justify-center gap-3"
                >
                    <Mic className="w-5 h-5" />
                    Start Call
                </button>
            ) : status === 'connecting' ? (
                 <button 
                    disabled
                    className="w-full py-4 rounded-full bg-slate-800 text-slate-400 font-bold text-lg cursor-not-allowed flex items-center justify-center gap-3"
                >
                    <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                    Connecting...
                </button>
            ) : (
                <button 
                    onClick={handleDisconnect}
                    className="w-full py-4 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 font-bold text-lg hover:bg-red-500 hover:text-white transition-all transform active:scale-95 flex items-center justify-center gap-3"
                >
                    <PhoneOff className="w-5 h-5" />
                    End Call
                </button>
            )}
        </div>
      </div>
    </div>
  );
};