import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';
import { LeadFormModal } from './LeadFormModal';

const plans = [
  {
    name: 'Trial',
    desc: 'Perfect for you to test the waters.',
    price: '$99',
    features: [
      'Your AI inbound call bot',
      'Automated counter booking',
      'Missed call text back',
      '100 interactions',
      '7-day full access'
    ]
  },
  {
    name: 'Growth',
    desc: 'Your complete automated sales machine.',
    price: '$997',
    popular: true,
    features: [
      'All Trial features included',
      '4,000 - 6,000 interactions',
      '2-3 AI phone numbers',
      'Inbound & Outbound AI',
      'Smart lead qualification',
      'Pipeline automation',
      'Monthly optimization calls'
    ]
  },
  {
    name: 'Starter',
    desc: 'Your essential automation suite.',
    price: '$497',
    popular: false,
    features: [
      'All Trial features included',
      '1,000 AI interactions/mo',
      '1 AI phone number',
      'Basic CRM integration',
      'Automated Email Handling',
      'Standard Support'
    ]
  }
];

export const Pricing: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // NOTE: If you have Stripe Payment Links, you can replace the onClick with:
  // onClick={() => window.open('https://buy.stripe.com/your-link', '_blank')}
  
  return (
    <section id="pricing" className="py-24 relative">
      <LeadFormModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
           <h2 className="text-sm font-bold text-brand-600 tracking-widest uppercase mb-3">Simple Pricing</h2>
          <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight">
            Scale as you grow.
          </h2>
          <p className="mt-4 text-xl text-slate-500">
            Transparent plans. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative flex flex-col p-8 rounded-[2rem] transition-all duration-300 ${
                plan.popular 
                  ? 'glass-card border-brand-300/50 shadow-2xl shadow-brand-500/10 scale-105 z-10' 
                  : 'glass bg-white/40 border-white/50 hover:bg-white/60 hover:-translate-y-1'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-brand-600 to-violet-600 text-white shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-2xl font-bold ${plan.popular ? 'text-brand-600' : 'text-slate-900'}`}>{plan.name}</h3>
                <p className="text-slate-500 text-sm mt-2 font-medium">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-extrabold text-slate-900 tracking-tight">{plan.price}</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mr-3 ${plan.popular ? 'bg-brand-100 text-brand-600' : 'bg-slate-200 text-slate-600'}`}>
                        <Check className="w-3 h-3" strokeWidth={3} />
                    </div>
                    <span className="text-slate-600 text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.popular ? 'primary' : 'outline'} 
                className="w-full"
                onClick={() => setIsContactModalOpen(true)}
              >
                Get {plan.name}
              </Button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
             <div className="glass-card inline-flex items-center justify-center p-8 rounded-[2rem] w-full max-w-4xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 relative z-10">
                    <div className="text-left">
                        <h3 className="text-2xl font-bold text-slate-900">Enterprise</h3>
                        <p className="text-slate-500 font-medium">For large-scale operations requiring custom integration.</p>
                    </div>
                    <Button 
                      variant="secondary" 
                      size="lg"
                      onClick={() => setIsContactModalOpen(true)}
                    >
                      Contact Sales
                    </Button>
                </div>
             </div>
        </div>

      </div>
    </section>
  );
};