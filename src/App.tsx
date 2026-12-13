import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { motion } from 'motion/react';
import { ResumeModal } from './components/ResumeModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import NetworkBackground from './components/NetworkBackground';
import InteractiveHeroPortrait from './components/InteractiveHeroPortrait';
import { ProjectItem } from './data/projectsData';
import { 
  X, 
  Github, 
  Linkedin, 
  Mail, 
  Menu,
  Phone
} from 'lucide-react';

export default function App() {
  // Navigation active tab & mobile menu
  const [activeNav, setActiveNav] = useState<'hero' | 'solutions' | 'projects' | 'process' | 'about' | 'contact'>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modals state
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);
  const [isCaseStudyModalOpen, setIsCaseStudyModalOpen] = useState(false);

  // Open Case Study Modal
  const handleOpenCaseStudy = (project: ProjectItem) => {
    setSelectedCaseStudy(project);
    setIsCaseStudyModalOpen(true);
  };

  // Open Interactive Previews
  const handleOpenInteractivePreview = (_type?: string) => {
    // Reserved for future interactive applet demos
  };

  return (
    <div id="app-root" className="min-h-screen flex flex-col bg-[#0A0A0A] text-white selection:bg-[#FF4D00] selection:text-white scroll-smooth overflow-x-hidden font-sans relative">
      
      {/* Interactive Network Background */}
      <NetworkBackground />

      {/* ========================================================================= */}
      {/* HEADER / NAVIGATION BAR (EXACT MATCH TO REFERENCE) */}
      {/* ========================================================================= */}
      <header className="relative z-40 w-full max-w-7xl mx-auto pt-3 sm:pt-4 px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-4 sm:gap-8 py-2.5 sm:py-3 px-4 sm:px-6 bg-[#111111] border border-[#222222] rounded-xl shadow-lg">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group cursor-pointer whitespace-nowrap shrink-0">
            <div className="flex items-center text-xl sm:text-2xl font-black text-white font-display tracking-tight">
              <span>Cod</span>
              <span className="text-[#FF4D00] font-black text-2xl sm:text-3xl leading-none inline-block mx-0.5 tracking-tighter">≡</span>
              <span>r</span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <a
              href="#hero"
              onClick={() => setActiveNav('hero')}
              className={`text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeNav === 'hero'
                  ? 'text-[#FF4D00] font-semibold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              Home
            </a>

            <a
              href="#solutions"
              onClick={() => setActiveNav('solutions')}
              className={`text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeNav === 'solutions'
                  ? 'text-[#FF4D00] font-semibold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              Solutions
            </a>

            <a
              href="#projects"
              onClick={() => setActiveNav('projects')}
              className={`text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeNav === 'projects'
                  ? 'text-[#FF4D00] font-semibold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              Projects
            </a>

            <a
              href="#about"
              onClick={() => setActiveNav('about')}
              className={`text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeNav === 'about'
                  ? 'text-[#FF4D00] font-semibold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              About
            </a>
          </div>

          {/* Right Action Button - LET'S TALK */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#contact"
              onClick={() => setActiveNav('contact')}
              className="bg-[#FF4D00] hover:bg-[#E04400] text-white text-xs sm:text-[13px] font-bold px-4 sm:px-5 py-2 min-h-[40px] flex items-center rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Let's Talk
            </a>

            {/* Mobile menu hamburger toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden h-10 w-10 flex items-center justify-center text-neutral-300 hover:text-white bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 p-2 bg-[#121212] border border-[#222222] rounded-xl flex flex-col gap-1 shadow-2xl relative z-50"
          >
            {[
              { id: 'hero', label: 'Home', href: '#hero' },
              { id: 'solutions', label: 'Solutions', href: '#solutions' },
              { id: 'projects', label: 'Projects', href: '#projects' },
              { id: 'about', label: 'About', href: '#about' },
              { id: 'contact', label: 'Contact', href: '#contact' }
            ].map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`px-3.5 py-2.5 min-h-[44px] flex items-center rounded-lg text-sm font-medium ${
                  activeNav === item.id 
                    ? 'bg-[#FF4D00] text-white font-semibold' 
                    : 'text-neutral-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* MAIN BODY CONTENT */}
      {/* ========================================================================= */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-x-clip">
        
        {/* ========================================================================= */}
        {/* HERO SECTION */}
        {/* ========================================================================= */}
        <section id="hero" className="relative pt-1 sm:pt-2 pb-6 lg:pb-8">
          <div className="relative z-10 w-full flex flex-col items-center justify-center">
            <InteractiveHeroPortrait onOpenResume={() => setIsResumeModalOpen(true)} />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SERVICES / SOLUTIONS SECTION (4 Clean Cards) */}
        {/* ========================================================================= */}
        <ServicesSection />

        {/* ========================================================================= */}
        {/* FEATURED & ADDITIONAL PROJECTS SECTION */}
        {/* ========================================================================= */}
        <ProjectsSection 
          onOpenCaseStudy={handleOpenCaseStudy}
          onOpenInteractivePreview={handleOpenInteractivePreview}
        />

        {/* ========================================================================= */}
        {/* ENGINEERING PROCESS SECTION (Discover → Analyze → Build → Deploy) */}
        {/* ========================================================================= */}
        <ProcessSection />

        {/* ========================================================================= */}
        {/* FOCUSED TECH STACK SECTION */}
        {/* ========================================================================= */}
        <TechStackSection />

        {/* ========================================================================= */}
        {/* ABOUT SECTION */}
        {/* ========================================================================= */}
        <section id="about" className="py-10 sm:py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] leading-tight mb-4">
              Turning Raw Data Into <span className="text-[#FF4D00]">Actionable AI Solutions</span>
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
              I engineer practical machine learning models, executive BI dashboards, and full-stack AI SaaS applications grounded in clean Python and TypeScript architecture.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-mono text-neutral-400">
              <span>BS in Computer Science · Federal Urdu University</span>
              <span aria-hidden="true" className="text-[#FF4D00] hidden sm:inline">·</span>
              <span>AI/ML · Data Analytics · Full-Stack SaaS</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* CONTACT / CTA SECTION */}
        {/* ========================================================================= */}
        <section id="contact" className="py-10 sm:py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] mb-3">
              Let's Work Together
            </h2>
            <div className="w-10 h-0.5 bg-[#FF4D00] mx-auto mb-3" />
            <p className="text-neutral-400 text-[13px] sm:text-sm">
              Have a data challenge, ML model, or custom AI app in mind?
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              
              {/* Direct Email */}
              <a 
                href="mailto:anaskhanz.dev@gmail.com"
                className="bg-[#121212] border border-[#222222] p-4 sm:p-5 min-h-[72px] rounded-xl flex items-center gap-3.5 sm:gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider block">Email</span>
                  <span className="text-white group-hover:text-[#FF4D00] text-sm font-semibold transition-colors mt-0.5 block truncate">
                    anaskhanz.dev@gmail.com
                  </span>
                </div>
              </a>

              {/* WhatsApp & Phone */}
              <a 
                href="https://wa.me/923112813828" 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#121212] border border-[#222222] p-4 sm:p-5 min-h-[72px] rounded-xl flex items-center gap-3.5 sm:gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Phone size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider block">WhatsApp</span>
                  <span className="text-white group-hover:text-[#FF4D00] text-sm font-semibold transition-colors mt-0.5 block">
                    +92 311 2813828
                  </span>
                </div>
              </a>

              {/* LinkedIn Profile */}
              <a 
                href="https://www.linkedin.com/in/anas-khan1290/" 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#121212] border border-[#222222] p-4 sm:p-5 min-h-[72px] rounded-xl flex items-center gap-3.5 sm:gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Linkedin size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider block">LinkedIn</span>
                  <span className="text-white group-hover:text-[#FF4D00] text-sm font-semibold transition-colors mt-0.5 block truncate">
                    linkedin.com/in/anas-khan1290
                  </span>
                </div>
              </a>

              {/* GitHub Code */}
              <a 
                href="https://github.com/AnasKhan2310" 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#121212] border border-[#222222] p-4 sm:p-5 min-h-[72px] rounded-xl flex items-center gap-3.5 sm:gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Github size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider block">GitHub</span>
                  <span className="text-white group-hover:text-[#FF4D00] text-sm font-semibold transition-colors mt-0.5 block truncate">
                    github.com/AnasKhan2310
                  </span>
                </div>
              </a>

            </div>
          </div>

        </section>

      </main>

      {/* ========================================================================= */}
      {/* FOOTER */}
      {/* ========================================================================= */}
      <footer className="w-full border-t border-[#1C1C1C] bg-[#0D0D0D] py-7 sm:py-8 relative z-10 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white text-base">Cod<span className="text-[#FF4D00]">≡</span>r</span>
            <span className="text-neutral-700">|</span>
            <span>Muhammad Anas Khan</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.linkedin.com/in/anas-khan1290/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg text-neutral-400 hover:text-[#FF4D00] hover:bg-white/5 transition-colors"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="https://github.com/AnasKhan2310"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg text-neutral-400 hover:text-[#FF4D00] hover:bg-white/5 transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href="mailto:anaskhanz.dev@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-lg text-neutral-400 hover:text-[#FF4D00] hover:bg-white/5 transition-colors"
            >
              <Mail size={17} />
            </a>
          </div>

          <div className="font-mono text-[11px] text-neutral-600">
            &copy; {new Date().getFullYear()} Muhammad Anas Khan.
          </div>

        </div>
      </footer>

      {/* Analytics & Modals */}
      <Analytics />
      <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
      <CaseStudyModal 
        project={selectedCaseStudy} 
        isOpen={isCaseStudyModalOpen} 
        onClose={() => setIsCaseStudyModalOpen(false)} 
        onOpenInteractivePreview={handleOpenInteractivePreview}
      />
    </div>
  );
}
