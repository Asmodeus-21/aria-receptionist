import React from 'react';

interface SimplePageProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const SimplePage: React.FC<SimplePageProps> = ({ title, subtitle, children }) => {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl text-slate-500 font-medium">
            {subtitle}
          </p>
        )}
      </div>
      
      <div className="glass-card rounded-[2rem] p-8 md:p-12 shadow-sm text-slate-600 leading-relaxed space-y-6">
        {children}
      </div>
    </div>
  );
};