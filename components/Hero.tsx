import React, { useState } from 'react';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';
import { DemoModal } from './DemoModal';

export const Hero: React.FC = () => {
  const [showDemo, setShowDemo] = useState(false);

  const scrollToPricing = () => {
      const element = document.querySelector('#pricing');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <DemoModal isOpen={showDemo} onClose={() => setShowDemo(false)} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 backdrop-blur-sm shadow-sm text-sm text-brand-700 font-semibold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-600"></span>
              </span>
              The Future of Reception is Here
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
              Meet Aria — The World’s <br/>
              <span className="text-gradient">
                #1 AI Receptionist
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              Reinventing how you handle calls, appointments, calendars, messages, and customers — 24/7, flawlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-brand-600/20" onClick={scrollToPricing}>
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="secondary" 
                className="w-full sm:w-auto"
                onClick={() => setShowDemo(true)}
              >
                <Play className="mr-2 w-5 h-5 fill-current" /> Watch Demo
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-slate-600 text-sm font-medium animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <div className="flex items-center gap-2">
                <div className="bg-accent-green/10 p-1 rounded-full">
                  <CheckCircle2 className="text-accent-green w-4 h-4" />
                </div>
                24/7 Availability
              </div>
              <div className="flex items-center gap-2">
                 <div className="bg-brand-100 p-1 rounded-full">
                  <CheckCircle2 className="text-brand-600 w-4 h-4" />
                </div>
                Instant Setup
              </div>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none perspective-1000 animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="relative rounded-[2rem] glass-card p-2 shadow-2xl shadow-indigo-500/20 transform transition-transform hover:-translate-y-2 duration-500">
              
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 rounded-[2rem] pointer-events-none"></div>

              <div className="bg-slate-50/50 rounded-[1.8rem] overflow-hidden border border-white/50">
                 {/* Fake UI Header */}
                 <div className="bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-slate-100">
                    <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                         <div className="space-y-1">
                             <div className="w-24 h-2 bg-slate-200 rounded-full"></div>
                             <div className="w-16 h-1.5 bg-slate-100 rounded-full"></div>
                         </div>
                    </div>
                    <div className="flex gap-1.5">
                       <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    </div>
                 </div>
                 
                 {/* Fake UI Body */}
                 <div className="p-8 relative">
                    <div className="absolute top-8 right-8 inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-accent-green shadow-sm border border-white/60">
                       <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
                       Active
                    </div>
   
                    <div className="space-y-8">
                       <div className="space-y-2">
                           <div className="text-slate-400 text-xs uppercase tracking-wider font-bold">Live Dashboard</div>
                           <div className="text-5xl font-extrabold text-slate-900 flex items-baseline gap-2">
                               +42 
                               <span className="text-sm font-semibold text-slate-500">Calls Managed Today</span>
                           </div>
                       </div>
                       
                       <div className="grid grid-cols-2 gap-4">
                           <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                               <div className="text-brand-600 text-xs font-bold uppercase mb-2">Response Time</div>
                               <div className="text-3xl font-bold text-slate-900">
                                   &lt;100<span className="text-lg text-slate-500">ms</span>
                               </div>
                           </div>
                           <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                               <div className="text-accent-purple text-xs font-bold uppercase mb-2">Success Rate</div>
                               <div className="text-3xl font-bold text-slate-900">99.9%</div>
                           </div>
                       </div>
                       
                       <div className="h-40 w-full bg-gradient-to-t from-brand-50 to-transparent rounded-2xl border border-dashed border-brand-200 flex items-end justify-center pb-4 relative overflow-hidden">
                            {/* Abstract Chart Line */}
                            <svg className="absolute bottom-0 w-full h-full text-brand-500/20" viewBox="0 0 100 50" preserveAspectRatio="none">
                                <path d="M0 50 L0 30 Q10 20 20 35 T40 25 T60 30 T80 10 L100 5 L100 50 Z" fill="currentColor" />
                            </svg>
                            <svg className="absolute bottom-0 w-full h-full text-brand-500" viewBox="0 0 100 50" preserveAspectRatio="none">
                                <path d="M0 30 Q10 20 20 35 T40 25 T60 30 T80 10 L100 5" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            </svg>
                            <span className="text-brand-400/60 text-xs font-medium relative z-10">Real-time Activity</span>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};