import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Aria hasn't just replaced our reception; it improved it. We capture every lead, 24/7, and our closing rate has increased by 35%.",
    author: "Sarah Jenkins",
    role: "Elite Realty Group",
    color: "bg-blue-500"
  },
  {
    quote: "The multilingual capabilities are flawless. Aria speaks to our Japanese clients with the same fluency and professionalism as our US partners.",
    author: "Kenji Tanaka",
    role: "Pacific Trade Corp",
    color: "bg-indigo-500"
  },
  {
    quote: "Our front desk was overwhelmed. Aria stepped in and now handles 400+ calls a week. It books appointments directly while my staff focus on patient care.",
    author: "Dr. Elena Rodriguez",
    role: "Vitality Health Clinic",
    color: "bg-emerald-500"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight">
            Loved by businesses worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8 rounded-[2rem] relative group hover:-translate-y-2 transition-all duration-300">
              <div className="mb-6 text-brand-200 group-hover:text-brand-500 transition-colors">
                  <Quote className="w-10 h-10 fill-current" />
              </div>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed font-medium">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold">{t.author}</h4>
                  <p className="text-brand-600 text-sm font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};