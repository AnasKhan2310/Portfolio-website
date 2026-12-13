import React from 'react';
import { BarChart3, Brain, Sparkles, Globe } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      id: 'analytics',
      title: 'Data Analytics & BI',
      number: '01',
      icon: BarChart3,
      line: 'Interactive KPI dashboards and Python/SQL data pipelines.',
      isHighlighted: false
    },
    {
      id: 'ml-prediction',
      title: 'Machine Learning',
      number: '02',
      icon: Brain,
      line: 'Predictive models for churn, lead scoring, and recommendations.',
      isHighlighted: false
    },
    {
      id: 'gen-ai',
      title: 'Generative AI & LLMs',
      number: '03',
      icon: Sparkles,
      line: 'Document Q&A, OCR extraction, and custom LLM workflows.',
      isHighlighted: true
    },
    {
      id: 'saas-web',
      title: 'Web Apps & SaaS',
      number: '04',
      icon: Globe,
      line: 'Full-stack FastAPI & Next.js apps with auth and Stripe billing.',
      isHighlighted: false
    }
  ];

  return (
    <section id="solutions" className="py-10 sm:py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] mb-3">
          How I Help Businesses Solve Problems
        </h2>
        <div className="w-10 h-0.5 bg-[#FF4D00] mx-auto" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {services.map((srv) => {
          const Icon = srv.icon;
          return (
            <div
              key={srv.id}
              className={`p-4 sm:p-5 rounded-xl flex flex-col justify-between transition-colors ${
                srv.isHighlighted
                  ? 'bg-[#141414] border border-[#FF4D00]/60'
                  : 'bg-[#121212] border border-[#222222] hover:border-[#383838]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                  <div className="h-9 w-9 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#FF4D00]">
                    <Icon size={17} />
                  </div>
                  <span className="text-xs font-mono font-bold text-neutral-500 tabular-nums">
                    {srv.number}
                  </span>
                </div>

                <h3 className="text-base font-bold font-display text-white tracking-tight mb-1.5">
                  {srv.title}
                </h3>

                <p className="text-[13px] sm:text-xs text-neutral-400 leading-relaxed">
                  {srv.line}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
