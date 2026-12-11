import { useState, useEffect, useRef } from 'react';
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
import { ANAS_CHATBOT_SYSTEM_INSTRUCTION } from './data/chatbotKnowledge';
import { 
  Send, 
  X, 
  Bot, 
  Github, 
  Linkedin, 
  Mail, 
  Menu,
  Phone
} from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  parts: { text: string }[];
}

export default function App() {
  // Navigation active tab & mobile menu
  const [activeNav, setActiveNav] = useState<'hero' | 'solutions' | 'projects' | 'process' | 'about' | 'contact'>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Floating Chatbot controls
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      parts: [{
        text: "Hello! I'm Anas's AI Assistant. Muhammad Anas Khan is an AI + Data + SaaS Developer (BSCS, Federal Urdu University) who ships deployed ML models, BI dashboards, and full-stack AI apps. What problem are you looking to solve today?"
      }]
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Modals state
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);
  const [isCaseStudyModalOpen, setIsCaseStudyModalOpen] = useState(false);

  // Message scroll reference
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to chatbot message updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Open Case Study Modal
  const handleOpenCaseStudy = (project: ProjectItem) => {
    setSelectedCaseStudy(project);
    setIsCaseStudyModalOpen(true);
  };

  // Open Interactive Previews
  const handleOpenInteractivePreview = (_type?: string) => {
    // Reserved for future interactive applet demos
  };

  // System instruction for Gemini chatbot
  const systemInstruction = ANAS_CHATBOT_SYSTEM_INSTRUCTION;

  const suggestions = [
    "How can Anas automate manual Excel/reporting or integrate AI?",
    "Tell me about Anas's deployed projects (MediScan AI, ZestFit & more)",
    "What roles, tech stack & services does Anas offer?"
  ];

  // Send message to Server
  const handleSendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text) return;

    const userMessage: ChatMessage = {
      role: 'user',
      parts: [{ text }]
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setChatError(null);

    const updatedHistory = [...messages, userMessage].map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: msg.parts
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: updatedHistory,
          systemInstruction
        })
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("GEMINI_API_KEY_MISSING");
        }
        
        let errMessage = "Failed to fetch response";
        try {
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            const errData = await response.json();
            errMessage = errData.error || errMessage;
          } else {
            const text = await response.text();
            if (text.includes("<title>")) {
              const match = text.match(/<title>(.*?)<\/title>/);
              errMessage = match ? `Server Error: ${match[1]}` : `Server returned HTML error (${response.status})`;
            } else {
              errMessage = text.substring(0, 150) || `Server returned status code ${response.status}`;
            }
          }
        } catch (e) {
          errMessage = `Server error status: ${response.status}`;
        }
        throw new Error(errMessage);
      }

      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        setMessages(prev => [...prev, {
          role: 'assistant',
          parts: [{ text: data.text }]
        }]);
      } else {
        const text = await response.text();
        throw new Error(`Invalid non-JSON response from server: ${text.substring(0, 150)}`);
      }
    } catch (error: any) {
      console.error("Chatbot query error:", error);
      if (error.message === "GEMINI_API_KEY_MISSING" || error.message.includes("401")) {
        setChatError("API Key is missing. Please configure GEMINI_API_KEY in AI Studio to try out the AI assistant.");
      } else {
        setChatError(`Error: ${error.message || "Something went wrong. Please check your connection."}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="app-root" className="min-h-screen flex flex-col bg-[#0A0A0A] text-white selection:bg-[#FF4D00] selection:text-white scroll-smooth overflow-x-hidden font-sans relative">
      
      {/* Interactive Network Background */}
      <NetworkBackground />

      {/* ========================================================================= */}
      {/* HEADER / NAVIGATION BAR (EXACT MATCH TO REFERENCE) */}
      {/* ========================================================================= */}
      <header className="relative z-40 w-full max-w-7xl mx-auto pt-3 sm:pt-6 px-3 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-2.5 sm:py-3 px-3 sm:px-6 bg-[#111111] border border-[#222222] rounded-xl shadow-lg">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group cursor-pointer whitespace-nowrap shrink-0">
            <div className="flex items-center text-xl sm:text-2xl font-black text-white font-display tracking-tight">
              <span>Cod</span>
              <span className="text-[#FF4D00] font-black text-2xl sm:text-3xl leading-none inline-block mx-0.5 tracking-tighter">≡</span>
              <span>r</span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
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
              className="bg-[#FF4D00] hover:bg-[#E04400] text-white text-xs sm:text-[13px] font-bold px-4 sm:px-5 py-2 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Let's Talk
            </a>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 sm:p-2 text-neutral-300 hover:text-white bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg transition-colors"
              aria-label="Toggle Navigation Menu"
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
            className="md:hidden mt-2 p-2.5 bg-[#121212] border border-[#222222] rounded-lg flex flex-col gap-1 shadow-2xl relative z-50"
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
                className={`px-3 py-2 rounded-md text-xs font-medium ${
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
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10 overflow-x-hidden">
        
        {/* ========================================================================= */}
        {/* HERO SECTION */}
        {/* ========================================================================= */}
        <section id="hero" className="relative pt-4 sm:pt-6 pb-8 lg:pb-12">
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
        <section id="about" className="py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] leading-tight mb-4">
              Turning Raw Data Into <span className="text-[#FF4D00]">Actionable AI Solutions</span>
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
              I engineer practical machine learning models, executive BI dashboards, and full-stack AI SaaS applications grounded in clean Python and TypeScript architecture.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-mono text-neutral-400">
              <span>BS in Computer Science · Federal Urdu University</span>
              <span aria-hidden="true" className="text-[#FF4D00]">·</span>
              <span>AI/ML · Data Analytics · Full-Stack SaaS</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* CONTACT / CTA SECTION */}
        {/* ========================================================================= */}
        <section id="contact" className="py-12 lg:py-16 border-t border-[#1C1C1C] relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-[-0.02em] mb-3">
              Let's Work Together
            </h2>
            <div className="w-10 h-0.5 bg-[#FF4D00] mx-auto mb-3" />
            <p className="text-neutral-400 text-xs sm:text-sm">
              Have a data challenge, ML model, or custom AI app in mind?
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Direct Email */}
              <a 
                href="mailto:anaskhanz.dev@gmail.com"
                className="bg-[#121212] border border-[#222222] p-5 rounded-xl flex items-center gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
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
                className="bg-[#121212] border border-[#222222] p-5 rounded-xl flex items-center gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Phone size={20} />
                </div>
                <div className="min-w-0">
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
                className="bg-[#121212] border border-[#222222] p-5 rounded-xl flex items-center gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Linkedin size={20} />
                </div>
                <div className="min-w-0">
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
                className="bg-[#121212] border border-[#222222] p-5 rounded-xl flex items-center gap-4 hover:border-[#FF4D00]/50 hover:bg-[#161616] transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center text-[#FF4D00] shrink-0">
                  <Github size={20} />
                </div>
                <div className="min-w-0">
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
      <footer className="w-full border-t border-[#1C1C1C] bg-[#0D0D0D] py-8 relative z-10 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white text-base">Cod<span className="text-[#FF4D00]">≡</span>r</span>
            <span className="text-neutral-700">|</span>
            <span>Muhammad Anas Khan</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/anas-khan1290/" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-[#FF4D00] transition-colors">
              <Linkedin size={16} />
            </a>
            <a href="https://github.com/AnasKhan2310" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-[#FF4D00] transition-colors">
              <Github size={16} />
            </a>
            <a href="mailto:anaskhanz.dev@gmail.com" className="text-neutral-400 hover:text-[#FF4D00] transition-colors">
              <Mail size={16} />
            </a>
          </div>

          <div className="font-mono text-[11px] text-neutral-600">
            &copy; {new Date().getFullYear()} Muhammad Anas Khan.
          </div>

        </div>
      </footer>

      {/* ========================================================================= */}
      {/* FLOATING GEMINI AI CHATBOT DRAWER */}
      {/* ========================================================================= */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 font-sans">
        
        {!isChatOpen ? (
          <button 
            id="chatbot-trigger-bubble"
            onClick={() => setIsChatOpen(true)}
            className="h-12 w-12 rounded-full bg-[#FF4D00] hover:bg-[#E04400] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            title="Ask Anas's AI Assistant"
            aria-label="Open AI Assistant Chat"
          >
            <Bot size={22} className="text-white" />
            <span className="absolute top-0 right-0 h-3 w-3 bg-[#FF4D00] border-2 border-[#0A0A0A] rounded-full" />
          </button>
        ) : (
          <div className="w-[calc(100vw-32px)] sm:w-[370px] max-w-[370px] h-[480px] max-h-[calc(100vh-90px)] bg-[#121212] border border-[#2A2A2A] rounded-xl shadow-xl flex flex-col overflow-hidden relative">
            
            {/* Header */}
            <div className="bg-[#1A1A1A] px-4 py-3.5 border-b border-[#262626] flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 bg-[#FF4D00]/10 border border-[#FF4D00]/30 rounded-lg flex items-center justify-center">
                  <Bot size={16} className="text-[#FF4D00]" />
                </div>
                <div>
                  <h3 className="font-bold text-xs tracking-wider uppercase font-mono text-white">ANAS'S AI ASSISTANT</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00] inline-block animate-ping" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00] inline-block -ml-2.5" />
                    <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest font-mono">ONLINE</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="p-1 text-neutral-400 hover:text-white rounded-md hover:bg-white/5 transition-colors cursor-pointer"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat History Panel */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col bg-[#0F0F0F]">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 rounded-xl text-xs leading-relaxed max-w-[85%] ${
                    msg.role === 'user' 
                      ? 'bg-[#FF4D00] text-white rounded-br-none font-medium' 
                      : 'bg-[#181818] text-neutral-200 border border-[#282828] rounded-bl-none'
                  }`}>
                    {msg.parts[0].text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-xl bg-[#181818] border border-[#282828] text-xs text-neutral-400 rounded-bl-none flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-[#FF4D00] rounded-full animate-bounce" />
                    <span className="h-1.5 w-1.5 bg-[#FF4D00] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 bg-[#FF4D00] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              {chatError && (
                <div className="p-3 bg-red-950/40 border border-red-800/60 text-red-300 rounded-xl text-xs flex flex-col gap-1.5 font-mono">
                  <p className="font-bold text-[10px] uppercase text-red-400">Notice:</p>
                  <p className="text-[11px]">{chatError}</p>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length === 1 && (
              <div className="px-3 py-2 border-t border-[#222222] bg-[#141414] flex flex-col gap-1 shrink-0">
                <span className="text-[8.5px] text-neutral-500 font-bold uppercase tracking-wider font-mono">Suggested Inquiries</span>
                <div className="flex flex-col gap-1">
                  {suggestions.map((prompt, sIdx) => (
                    <button 
                      key={sIdx}
                      onClick={() => handleSendMessage(prompt)}
                      className="text-left text-xs text-neutral-300 hover:text-white bg-[#1A1A1A] hover:bg-[#242424] border border-[#282828] px-2.5 py-1.5 rounded-md transition-all cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Box */}
            <div className="p-2.5 border-t border-[#222222] bg-[#141414] flex items-center gap-2">
              <input 
                type="text" 
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage(inputMessage);
                }}
                disabled={isLoading}
                placeholder="Ask about AI & Data Solutions..." 
                className="flex-1 bg-[#1E1E1E] text-white text-xs border border-[#2D2D2D] focus:border-[#FF4D00] focus:outline-none rounded-lg px-3 py-2.5 transition-colors disabled:opacity-50"
              />
              <button 
                onClick={() => handleSendMessage(inputMessage)}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-[#FF4D00] hover:bg-[#E04400] text-white p-2.5 rounded-lg transition-all flex items-center justify-center disabled:bg-neutral-800 disabled:text-neutral-600 shrink-0 cursor-pointer"
                title="Send"
              >
                <Send size={14} />
              </button>
            </div>

          </div>
        )}

      </div>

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
