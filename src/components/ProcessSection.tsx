import React from 'react';
import { Search, LineChart, Code2, CheckCircle2 } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      icon: Search,
      line: 'Define goals, bottlenecks, and measurable outcomes.'
    },
    {
      number: '02',
      title: 'Analyze',
      icon: LineChart,
      line: 'Audit data sources and design clean system architecture.'
    },
    {
      number: '03',
      title: 'Build',
      icon: Code2,
      line: 'Develop ML models, APIs, and responsive dashboards.'
    },
    {
      number: '04',
      title: 'Deploy',
      icon: CheckCircle2,
      line: 'Launch to cloud, verify accuracy, and monitor performance.'
    }
  ];

  return (
    <section className="py-10 sm:py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] mb-3">
          My Engineering Process
        </h2>
        <div className="w-10 h-0.5 bg-[#FF4D00] mx-auto" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="bg-[#121212] border border-[#222222] hover:border-[#383838] p-4 sm:p-5 rounded-xl flex flex-col justify-between transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                  <div className="h-9 w-9 rounded-lg bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#FF4D00]">
                    <Icon size={16} />
                  </div>
                  <span className="text-sm font-mono font-bold text-neutral-500 group-hover:text-[#FF4D00] transition-colors tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-bold font-display text-white tracking-tight mb-1.5">
                  {step.title}
                </h3>

                <p className="text-[13px] sm:text-xs text-neutral-400 leading-relaxed">
                  {step.line}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProcessSection;
