import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cpu, Layers, Server, Zap, Database, Terminal } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data';

interface HomeSectionProps {
  setActiveTab: (tab: string) => void;
  setSelectedProject: (project: Project) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ setActiveTab, setSelectedProject }) => {
  const featuredProject = PROJECTS.find((p) => p.id === 'reel-room') || PROJECTS[0];

  const coreTech = [
    { name: 'React.js', icon: <Cpu className="w-4 h-4 text-[#0047FF]" /> },
    { name: 'TypeScript', icon: <Terminal className="w-4 h-4 text-[#0047FF]" /> },
    { name: 'WebRTC / WebSockets', icon: <Zap className="w-4 h-4 text-[#0047FF]" /> },
    { name: 'Node.js & Express', icon: <Server className="w-4 h-4 text-[#0047FF]" /> },
    { name: 'MongoDB / SQL', icon: <Database className="w-4 h-4 text-[#0047FF]" /> },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="space-y-24 py-12 px-6 md:px-16 max-w-7xl mx-auto"
      id="home-section"
    >
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6">
        {/* Left text - Typographic centerpiece */}
        <div className="lg:col-span-7 space-y-6">
          <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
            VIKAS MISHRA — PORTFOLIO
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B1C1C] leading-none">
            Engineering Scalable Digital Solutions.
          </h1>
          <p className="font-sans text-md text-[#1B1C1C]/70 leading-relaxed max-w-xl">
            Hi, I’m Vikas. I build high-performance, real-time multimedia watch-parties, synchronized multi-streams, and offline-first messaging grids. Specialized in low-latency communication structures and premium visual layouts.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => { setActiveTab('work'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-6 py-3.5 bg-[#1B1C1C] text-[#FAF9F9] text-xs font-bold tracking-widest hover:bg-[#0047FF] transition-all flex items-center space-x-2 transform active:scale-95 cursor-pointer"
              id="hero-cta-primary"
            >
              <span>VIEW ALL PROJECTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-6 py-3.5 bg-transparent border border-[#1B1C1C] text-[#1B1C1C] text-xs font-bold tracking-widest hover:bg-[#1B1C1C] hover:text-[#FAF9F9] transition-all transform active:scale-95 cursor-pointer"
              id="hero-cta-secondary"
            >
              CONNECT SECURELY
            </button>
          </div>
        </div>

        {/* Right workspace image - Luxury branding frame */}
        <div className="lg:col-span-5">
          <div className="relative border border-[#1B1C1C] p-3 bg-white shadow-xl group">
            <div className="w-full h-80 bg-[#F5F5F5] overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjlgw48lB48f3jebN0NUgmIAVAXH7iHaH31IKe2UkkF6idlk363cKUA2KXNY_kcrLh_mcAJiXABJ8gGSx11QIyw21UguLbHtJkFuKXestLASfHRFfoq_bSJ_pAOwyz1VjPwAd0HEkIjQWgkjOFVVew-NLUNperXVUFAi87CxLEWb0E5MbSVMlb23N3Qry8lNj0LAsnWINUomTBZDUUbohyJTEagwStKd3hBSqq-l3SCBakPPTHWZDN" 
                alt="Developer Workstation Layout"
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Minimal overlays */}
            <div className="absolute -bottom-4 -left-4 bg-[#1B1C1C] text-[#FAF9F9] font-mono text-[10px] tracking-widest px-4 py-2 border border-[#FAF9F9]/10">
              LOC: 12.9716° N, 77.5946° E
            </div>
          </div>
        </div>
      </section>

      {/* Core Technology Grid */}
      <section className="border-t border-b border-[#1B1C1C]/10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-center">
          <div className="md:col-span-4 space-y-1">
            <h2 className="font-sans font-bold text-xs tracking-widest text-[#1B1C1C]/50 uppercase">
              FOUNDATIONAL MATRIX
            </h2>
            <p className="font-serif text-lg font-bold text-[#1B1C1C]">
              Core Technical Stack
            </p>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-4">
            {coreTech.map((tech) => (
              <div 
                key={tech.name}
                className="flex items-center space-x-2.5 bg-white border border-[#1B1C1C]/10 px-4 py-3 hover:border-[#0047FF] hover:shadow-md transition-all duration-300"
              >
                {tech.icon}
                <span className="font-sans text-xs font-bold text-[#1B1C1C] tracking-wide">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Selection Section */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#1B1C1C]/10 pb-4">
          <div className="space-y-1">
            <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
              SELECTION 01 — FEATURED PROJECT
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1B1C1C]">
              Reel Room
            </h2>
          </div>
          <button 
            onClick={() => { setActiveTab('work'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="hidden sm:flex items-center space-x-1.5 font-sans text-xs font-bold tracking-widest text-[#1B1C1C] hover:text-[#0047FF] transition-colors cursor-pointer"
          >
            <span>EXPLORE FULL DIRECTORY</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Feature showcase split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Video preview / Frame block */}
          <div className="lg:col-span-7 bg-[#1B1C1C] border border-[#1B1C1C] relative group overflow-hidden flex items-center justify-center min-h-[340px]">
            <img 
              src={featuredProject.imageUrl} 
              alt="Reel Room Application Dashboard"
              className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-101 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#1B1C1C]/15 group-hover:bg-transparent transition-colors duration-300" />
          </div>

          {/* Description & specs block */}
          <div className="lg:col-span-5 border border-[#1B1C1C]/10 p-8 bg-white flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-[#0047FF] font-bold tracking-wider">
                COORDINATION LAYER: WEBRTC + WEBSOCKETS
              </span>
              <p className="font-serif text-xl font-medium text-[#1B1C1C] leading-snug">
                Ultra-low latency watch-party app designed for seamless multi-user synchronization.
              </p>
              <p className="font-sans text-xs text-[#1B1C1C]/60 leading-relaxed">
                Designed for seamless multi-user synchronization (within 50ms) using WebRTC and WebSockets. Custom video processing pipeline reduces frame-drop rates by 40% under extreme packet loss.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {featuredProject.techStack.slice(0, 4).map((tech) => (
                  <span 
                    key={tech} 
                    className="px-2.5 py-1 bg-[#F5F5F5] border border-[#1B1C1C]/10 font-mono text-[9px] text-[#1B1C1C] font-semibold uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <button 
                onClick={() => setSelectedProject(featuredProject)}
                className="w-full py-3.5 bg-[#1B1C1C] hover:bg-[#0047FF] text-[#FAF9F9] text-xs font-bold tracking-widest transition-colors duration-200 transform active:scale-95 cursor-pointer"
                id="home-featured-action"
              >
                EXPLORE ARCHITECTURE
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Engineering Philosophy Section */}
      <section className="space-y-8">
        <div className="border-b border-[#1B1C1C]/10 pb-4">
          <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
            OPERATING MODEL
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1B1C1C] mt-1">
            Engineering Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Panel 1 */}
          <div className="border border-[#1B1C1C]/10 p-6 bg-white space-y-4 hover:border-[#1B1C1C] transition-all">
            <div className="w-10 h-10 bg-[#FAF9F9] border border-[#1B1C1C]/10 flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#0047FF]" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1B1C1C]">
              Clean Architecture
            </h3>
            <p className="font-sans text-xs text-[#1B1C1C]/75 leading-relaxed">
              Decoupling concerns completely. Domain boundaries remain absolute, enabling bulletproof automated coverage and rapid, risk-free iterations.
            </p>
          </div>

          {/* Panel 2 */}
          <div className="border border-[#1B1C1C]/10 p-6 bg-white space-y-4 hover:border-[#1B1C1C] transition-all">
            <div className="w-10 h-10 bg-[#FAF9F9] border border-[#1B1C1C]/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#0047FF]" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1B1C1C]">
              Performance First
            </h3>
            <p className="font-sans text-xs text-[#1B1C1C]/75 leading-relaxed">
              Profiling heap allocation, preventing memory leaks on video recyclers, and optimizing network sockets. Sub-millisecond execution target on crucial algorithms.
            </p>
          </div>

          {/* Panel 3 */}
          <div className="border border-[#1B1C1C]/10 p-6 bg-white space-y-4 hover:border-[#1B1C1C] transition-all">
            <div className="w-10 h-10 bg-[#FAF9F9] border border-[#1B1C1C]/10 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#0047FF]" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1B1C1C]">
              User-Centric Logic
            </h3>
            <p className="font-sans text-xs text-[#1B1C1C]/75 leading-relaxed">
              Engineering isn’t just about raw throughput—it’s about crafting seamless interfaces where intricate, multi-peer mechanics feel utterly invisible to the user.
            </p>
          </div>

        </div>
      </section>

      {/* CTA section */}
      <section className="bg-[#1B1C1C] text-[#FAF9F9] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg">
          <span className="font-mono text-[9px] text-[#0047FF] font-bold tracking-widest uppercase">
            CONNECTION ESTABLISHMENT
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight">
            Have a project or integration challenge in mind?
          </h2>
          <p className="font-sans text-xs text-[#FAF9F9]/70 leading-relaxed">
            Let’s collaborate to build real-time streaming pipelines, synchronization systems, or highly reactive web platforms.
          </p>
        </div>
        <div>
          <button 
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-6 py-4 bg-[#FAF9F9] hover:bg-[#0047FF] hover:text-[#FAF9F9] text-[#1B1C1C] text-xs font-bold tracking-widest transition-all uppercase whitespace-nowrap transform active:scale-95 cursor-pointer"
            id="home-cta-bottom"
          >
            ESTABLISH LINK
          </button>
        </div>
      </section>

    </motion.div>
  );
};
