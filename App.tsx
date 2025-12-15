import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { SimplePage } from './components/SimplePage';

type PageType = 'home' | 'privacy' | 'integrations' | 'changelog' | 'refund';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const navigate = (page: PageType) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(page);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            <Features />
            <Testimonials />
            <Pricing />
          </>
        );
      case 'refund':
        return (
          <SimplePage title="Refund Policy" subtitle="Strict No-Refund Policy">
            <div className="space-y-6">
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-800 font-semibold flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <p>All sales are final. By purchasing a subscription or credits, you acknowledge that no refunds will be issued under any circumstances.</p>
              </div>

              <h3 className="text-xl font-bold text-slate-900">Digital Goods & Services</h3>
              <p>
                Due to the immediate costs associated with provisioning AI models, GPU usage, and telecommunication infrastructure (phone numbers and real-time voice processing), Aria AI does not offer refunds for any subscription plans, add-ons, or usage credits once a purchase is made.
              </p>

              <h3 className="text-xl font-bold text-slate-900">Cancellation Policy</h3>
              <p>
                You may cancel your subscription at any time via your dashboard. Upon cancellation, you will retain access to your account and services through the end of your current billing period. 
                We do not provide prorated refunds for partial months or unused credits.
              </p>

              <h3 className="text-xl font-bold text-slate-900">Trial Period</h3>
              <p>
                We offer a comprehensive 7-day trial that provides full access to our core features. We strongly encourage all users to utilize this trial period to evaluate whether Aria meets their specific business requirements before upgrading to a paid plan.
              </p>
            </div>
          </SimplePage>
        );
      case 'privacy':
        return (
          <SimplePage title="Privacy Policy" subtitle="Last updated: October 2025">
             <p>Your privacy is critically important to us. At Aria AI, we have a few fundamental principles:</p>
             <ul className="list-disc pl-5 space-y-2">
               <li>We don't ask you for personal information unless we truly need it.</li>
               <li>We don't share your personal information with anyone except to comply with the law, develop our products, or protect our rights.</li>
               <li>We don't store personal information on our servers unless required for the on-going operation of one of our services.</li>
             </ul>
             <h3 className="text-xl font-bold text-slate-900 pt-4">Data Protection</h3>
             <p>All voice data is encrypted at rest and in transit using SOC2 Type II compliant standards. We do not use your customer calls to train our public models without explicit consent.</p>
             <h3 className="text-xl font-bold text-slate-900 pt-4">Contact Us</h3>
             <p>If you have questions about deleting or correcting your personal data please contact our support team.</p>
          </SimplePage>
        );
      case 'integrations':
        return (
          <SimplePage title="Integrations" subtitle="Aria plays nicely with your favorite tools.">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
               {['Salesforce', 'HubSpot', 'Zoho CRM', 'Google Calendar', 'Outlook', 'Clio', 'Zapier', 'Slack', 'Stripe'].map((tool) => (
                 <div key={tool} className="bg-white/50 border border-slate-200 p-6 rounded-xl flex items-center justify-center font-bold text-slate-700 shadow-sm">
                   {tool}
                 </div>
               ))}
            </div>
            <p className="mt-8 text-center text-sm">Don't see your tool? We have a custom API available on the Enterprise plan.</p>
          </SimplePage>
        );
       case 'changelog':
        return (
          <SimplePage title="Changelog" subtitle="Latest updates and improvements.">
            <div className="space-y-8 relative border-l border-slate-200 ml-4 pl-8">
              <div className="relative">
                <div className="absolute -left-[39px] bg-brand-600 w-5 h-5 rounded-full border-4 border-white"></div>
                <h3 className="font-bold text-slate-900">v2.0.0 - Live API Launch</h3>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Oct 24, 2025</span>
                <p className="mt-2">Released the new real-time voice engine powered by Gemini Live API. Latency reduced to &lt;100ms.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[39px] bg-slate-300 w-5 h-5 rounded-full border-4 border-white"></div>
                <h3 className="font-bold text-slate-900">v1.5.0 - Multi-language Support</h3>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Sep 10, 2025</span>
                <p className="mt-2">Added support for Japanese, Spanish, and French. improved accent recognition.</p>
              </div>
               <div className="relative">
                <div className="absolute -left-[39px] bg-slate-300 w-5 h-5 rounded-full border-4 border-white"></div>
                <h3 className="font-bold text-slate-900">v1.0.0 - Initial Release</h3>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Jan 01, 2025</span>
                <p className="mt-2">Public launch of Aria AI Receptionist.</p>
              </div>
            </div>
          </SimplePage>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 relative selection:bg-brand-500/30">
      
      {/* Global Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
         {/* Noise Texture */}
         <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
         
         {/* Animated Blobs */}
         <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-brand-400/20 rounded-full blur-[100px] animate-blob"></div>
         <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-indigo-400/20 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
         <div className="absolute bottom-[-10%] left-[20%] w-[45rem] h-[45rem] bg-violet-400/20 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header onNavigate={navigate} />
        <main className="flex-grow">
          {renderContent()}
        </main>
        <Footer onNavigate={navigate} />
        <ChatWidget />
      </div>
    </div>
  );
}

export default App;