import React from 'react';
import { Phone, Calendar, Mail, MessageSquare, Database, CreditCard, Users, Globe, Zap, BarChart3, Clock, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';

const features = [
  { 
    icon: Phone, 
    title: 'AI Phone Calls', 
    desc: 'Handles your calls so you never miss a lead. Natural voice processing handles interruptions gracefully.',
    color: 'text-brand-600',
    bg: 'bg-brand-50',
    colSpan: 'lg:col-span-2'
  },
  { 
    icon: Calendar, 
    title: 'Smart Scheduling', 
    desc: 'Books and confirms your appointments instantly by negotiating times directly with your calendar.',
    color: 'text-accent-purple',
    bg: 'bg-purple-50',
    colSpan: 'lg:col-span-1'
  },
  { 
    icon: Clock, 
    title: 'Calendar Sync', 
    desc: 'Syncs in real-time.',
    colSpan: 'lg:col-span-1'
  },
  { 
    icon: Mail, 
    title: 'Email Handling', 
    desc: 'Inbox zero, automated.',
    colSpan: 'lg:col-span-1'
  },
  { 
    icon: MessageSquare, 
    title: 'SMS Replies', 
    desc: 'Instant text follow-ups.',
    colSpan: 'lg:col-span-1'
  },
  { 
    icon: Database, 
    title: 'CRM Integration', 
    desc: 'Updates your CRM automatically with zero manual entry.',
    color: 'text-accent-green',
    bg: 'bg-green-50',
    colSpan: 'lg:col-span-2'
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-brand-600 tracking-widest uppercase mb-3">Intelligence Redefined</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Aria isn't just a receptionist. <br/>
            <span className="text-slate-400">It's your automated front office.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group glass-card rounded-[2rem] p-8 hover:-translate-y-1 transition-all duration-300 ${feature.colSpan || ''}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.bg || 'bg-slate-100'} ${feature.color || 'text-slate-600'}`}>
                    <feature.icon className="w-7 h-7" />
                </div>
                {feature.colSpan && (
                    <ArrowUpRight className="text-slate-300 group-hover:text-brand-500 transition-colors" />
                )}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
            </div>
          ))}
          
          {/* Fill the rest with smaller cards for standard features */}
          <div className="glass-card rounded-[2rem] p-8 lg:col-span-1 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-all duration-300">
             <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-4">
                 <Globe className="w-6 h-6" />
             </div>
             <h3 className="font-bold text-slate-900">Multi-Language</h3>
          </div>
           <div className="glass-card rounded-[2rem] p-8 lg:col-span-1 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-all duration-300">
             <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4">
                 <CreditCard className="w-6 h-6" />
             </div>
             <h3 className="font-bold text-slate-900">Payments</h3>
          </div>
           <div className="glass-card rounded-[2rem] p-8 lg:col-span-1 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-all duration-300">
             <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-xl flex items-center justify-center mb-4">
                 <ShieldCheck className="w-6 h-6" />
             </div>
             <h3 className="font-bold text-slate-900">Secure</h3>
          </div>
        </div>
      </div>
    </section>
  );
};