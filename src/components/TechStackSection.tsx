import React from 'react';
import { BarChart3, Database, Brain, Sparkles, Bot, Globe } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const skillCategories = [
    {
      category: 'Data Analytics & BI',
      icon: BarChart3,
      tools: 'Power BI · Pandas · NumPy · SQL · Recharts'
    },
    {
      category: 'Python & Pipelines',
      icon: Database,
      tools: 'Python · ETL Pipelines · Data Cleaning · REST APIs'
    },
    {
      category: 'Machine Learning',
      icon: Brain,
      tools: 'Scikit-learn · XGBoost · Classification · Regression'
    },
    {
      category: 'Generative AI & LLMs',
      icon: Sparkles,
      tools: 'Gemini · OpenAI · Claude · LangChain · OCR & RAG'
    },
    {
      category: 'AI Agents & Automation',
      icon: Bot,
      tools: 'AI Chatbots · Autonomous Agents · n8n · Webhooks'
    },
    {
      category: 'Web Apps & SaaS',
      icon: Globe,
      tools: 'FastAPI · Next.js · TypeScript · PostgreSQL · Stripe'
    }
  ];

  return (
    <section id="tech-stack" className="py-10 sm:py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] mb-3">
            Skills & Technical Tooling
          </h2>
          <div className="w-10 h-0.5 bg-[#FF4D00] mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillCategories.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div
                key={idx}
                className="bg-[#121212] border border-[#222222] hover:border-[#383838] p-4 sm:p-5 rounded-xl flex items-start gap-3.5 transition-colors"
              >
                <div className="h-9 w-9 rounded-lg bg-[#181818] border border-[#262626] flex items-center justify-center text-[#FF4D00] shrink-0 mt-0.5">
                  <Icon size={17} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold font-display text-white tracking-tight mb-1">
                    {group.category}
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 leading-relaxed">
                    {group.tools}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
