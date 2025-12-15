import React from 'react';
import { Twitter, Linkedin, Github } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkClass = "hover:text-brand-400 transition-colors cursor-pointer text-left";

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-violet-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Aria</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              The world's #1 AI Receptionist. Automating your business 24/7 with human-level intelligence and fluid conversation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-3 text-sm flex flex-col">
              <button onClick={() => onNavigate('home')} className={linkClass}>Features</button>
              <button onClick={() => onNavigate('home')} className={linkClass}>Pricing</button>
              <button onClick={() => onNavigate('integrations')} className={linkClass}>Integrations</button>
              <button onClick={() => onNavigate('changelog')} className={linkClass}>Changelog</button>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm flex flex-col">
              <button onClick={() => onNavigate('privacy')} className={linkClass}>Privacy Policy</button>
              <button onClick={() => onNavigate('refund')} className={linkClass}>Refund Policy</button>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Status</h4>
             <div className="flex items-center gap-2 text-sm text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                All Systems Operational
             </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2025 Aria AI, Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs">
             <span className="opacity-50">Powered by</span>
             <span className="text-white font-medium">Gemini 3.0 Pro</span>
          </div>
        </div>
      </div>
    </footer>
  );
};