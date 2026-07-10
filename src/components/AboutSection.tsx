import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Award, Quote, HelpCircle, ArrowRight } from 'lucide-react';
import { MILESTONES, FEEDBACKS } from '../data';

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ setActiveTab }) => {
  const [activeCompetency, setActiveCompetency] = useState<string | null>(null);

  const competencies = [
    {
      id: 'frontend',
      name: 'Frontend Architecture',
      percentage: 95,
      tools: 'React 18/19, TypeScript, Vite, Webpack, Tailwind CSS, State managers (Redux/Zustand), Modular Design tokens.',
    },
    {
      id: 'webrtc',
      name: 'Scalable WebRTC Systems',
      percentage: 88,
      tools: 'RTCPeerConnection, STUN/TURN server configuration, SDP handshake optimization, SFU/MCU media gateways, Peer coordination.',
    },
    {
      id: 'apis',
      name: 'API Design & Backend Sync',
      percentage: 90,
      tools: 'Node.js, Express, WebSocket protocol, Socket.io, GraphQL subscriptions, RESTful contracts, offline optimistic replication.',
    },
    {
      id: 'performance',
      name: 'Real-time Performance Tuning',
      percentage: 92,
      tools: 'Chrome DevTools profiling, memory heap monitoring, element recycling, layout thrashing resolution, requestAnimationFrame.',
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="space-y-24 py-12 px-6 md:px-16 max-w-7xl mx-auto"
      id="about-section"
    >
      
      {/* Bio / Summary Split Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Photo Frame */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative border border-[#1B1C1C] p-3 bg-white shadow-xl group">
            <div className="w-full h-[400px] bg-[#F5F5F5] overflow-hidden">
              <img 
                src="WhatsApp Image 2026-07-09 at 2.13.24 PM.jpeg" 
                alt="Vikas Mishra Software Engineer portrait"
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-101 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-6 left-6 bg-[#0047FF] text-[#FAF9F9] font-mono text-[9px] tracking-widest px-3 py-1 font-bold border border-[#FAF9F9]/20">
              PRINCIPAL DEVELOPER
            </div>
          </div>
        </div>

        {/* Right Side: Detailed Story */}
        <div className="lg:col-span-7 space-y-6">
          <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
            MEET THE ENGINEER
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1B1C1C]">
            I build high-performance streaming and communication apps.
          </h1>
          
          <div className="space-y-4 font-sans text-sm text-[#1B1C1C]/85 leading-relaxed">
            <p>
              Hello! I am <strong className="text-[#1B1C1C] font-semibold">Vikas Mishra</strong>, a senior Software Engineer dedicated to crafting robust, high-performance interactive systems. I specialize in designing ultra-low latency multimedia watch-parties, synchronized multi-streams, and offline-first messaging architectures.
            </p>
            <p>
              With a strong foundation in modern web technologies, real-time protocols, and browser runtime performance, I solve intricate engineering constraints: managing memory saturation when streaming dozens of simultaneous streams, eliminating playback drift across globally distributed room participants, and building resilient vector-clock ledgers that seamlessly reconcile offline operations.
            </p>
            <p>
              I believe in clean architectural boundaries, rigorous profiling, and strict scope discipline. When I write code, I structure it to scale—maintaining absolute separation of concerns so systems remain durable, easily testable, and lightning-fast.
            </p>
          </div>
        </div>

      </section>

      {/* Core Competencies Segment */}
      <section className="space-y-8">
        <div className="border-b border-[#1B1C1C]/10 pb-4">
          <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
            TECHNICAL SCORECARD
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1B1C1C] mt-1">
            Core Competencies
          </h2>
          <p className="font-sans text-xs text-[#1B1C1C]/50 mt-1">
            Hover over or click on any competency to display specific tools, protocols, and libraries utilized.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Progress Bars Block */}
          <div className="space-y-6">
            {competencies.map((comp) => (
              <div 
                key={comp.id}
                onMouseEnter={() => setActiveCompetency(comp.id)}
                onMouseLeave={() => setActiveCompetency(null)}
                onClick={() => setActiveCompetency(activeCompetency === comp.id ? null : comp.id)}
                className={`p-4 bg-white border transition-all duration-300 cursor-pointer ${
                  activeCompetency === comp.id 
                    ? 'border-[#0047FF] shadow-md bg-[#0047FF]/5' 
                    : 'border-[#1B1C1C]/10 hover:border-[#1B1C1C]'
                }`}
                id={`competency-bar-${comp.id}`}
              >
                <div className="flex items-center justify-between font-sans text-xs font-bold text-[#1B1C1C] mb-2 tracking-wide">
                  <span>{comp.name}</span>
                  <span className="font-mono text-[#0047FF]">{comp.percentage}%</span>
                </div>
                
                {/* Simulated bar */}
                <div className="w-full h-2 bg-[#F5F5F5] overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${comp.percentage}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-[#1B1C1C]"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Core tech stack breakdown description */}
          <div className="border border-[#1B1C1C] bg-[#1B1C1C] text-[#FAF9F9] p-8 flex flex-col justify-between min-h-[260px] relative">
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-[#0047FF] font-bold tracking-widest">
                DIAGNOSTICS PANEL
              </span>
              <h3 className="font-serif text-lg font-bold">
                {activeCompetency 
                  ? competencies.find((c) => c.id === activeCompetency)?.name 
                  : 'Operational Metadata'}
              </h3>
              <p className="font-sans text-xs text-[#FAF9F9]/80 leading-relaxed min-h-[60px]">
                {activeCompetency 
                  ? competencies.find((c) => c.id === activeCompetency)?.tools 
                  : 'Hover over or click any competency bar on the left to review Vikas\'s detailed tool registry, standards, and production implementations.'}
              </p>
            </div>
            <div className="border-t border-[#FAF9F9]/10 pt-4 flex items-center space-x-2 text-[10px] font-mono text-[#FAF9F9]/50">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>INTERACTIVE CORE MAP ACTIVE</span>
            </div>
          </div>

        </div>
      </section>

      {/* Professional Milestones (Timeline) */}
      <section className="space-y-8">
        <div className="border-b border-[#1B1C1C]/10 pb-4">
          <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
            CHRONOLOGICAL TIMELINE
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1B1C1C] mt-1">
            Professional Milestones
          </h2>
        </div>

        {/* Milestone cards */}
        <div className="space-y-8 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-[1px] before:bg-[#1B1C1C]/10" id="timeline-list">
          {MILESTONES.map((milestone) => (
            <div 
              key={milestone.id}
              className="relative pl-10 md:pl-12 space-y-3 group"
              id={`milestone-${milestone.id}`}
            >
              {/* Timing Node circle */}
              <div className="absolute left-1.5 top-1.5 w-6 h-6 rounded-full bg-white border border-[#1B1C1C] flex items-center justify-center transition-colors group-hover:bg-[#0047FF] group-hover:border-[#0047FF]">
                <Calendar className="w-3 h-3 text-[#1B1C1C] group-hover:text-[#FAF9F9]" />
              </div>

              {/* Milestone Details Block */}
              <div className="border border-[#1B1C1C]/10 bg-white p-6 hover:border-[#1B1C1C] transition-all space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-[#FAF9F9] bg-[#1B1C1C] px-2 py-0.5">
                      {milestone.year}
                    </span>
                    <span className="font-serif text-md font-bold text-[#1B1C1C]">
                      {milestone.title}
                    </span>
                  </div>
                  <span className="font-sans text-xs font-bold tracking-widest text-[#0047FF] uppercase">
                    {milestone.role}
                  </span>
                </div>

                <p className="font-sans text-xs text-[#1B1C1C]/75 leading-relaxed">
                  {milestone.description}
                </p>

                {/* Highlight banner inside */}
                <div className="p-3 bg-[#F5F5F5] border-l-2 border-[#0047FF] flex items-start space-x-2">
                  <Award className="w-4 h-4 text-[#0047FF] shrink-0 mt-0.5" />
                  <span className="font-mono text-[10px] text-[#1B1C1C]/80 leading-relaxed uppercase">
                    <strong>ACCOMPLISHMENT:</strong> {milestone.highlight}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Peer Feedback recommendations */}
      <section className="space-y-8">
        <div className="border-b border-[#1B1C1C]/10 pb-4">
          <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
            COLLEAGUE RECOMMENDATIONS
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1B1C1C] mt-1">
            Feedback &amp; Endorsements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="testimonials-grid">
          {FEEDBACKS.map((rec) => (
            <div 
              key={rec.id}
              className="border border-[#1B1C1C]/10 bg-white p-8 flex flex-col justify-between space-y-6 relative"
              id={`testimonial-${rec.id}`}
            >
              <div className="absolute top-6 right-8 text-[#0047FF]/10 select-none">
                <Quote className="w-12 h-12" />
              </div>

              <p className="font-serif italic text-sm text-[#1B1C1C]/80 leading-relaxed relative z-10">
                &ldquo;{rec.quote}&rdquo;
              </p>

              {/* Sender Details */}
              <div className="flex items-center space-x-3.5 border-t border-[#1B1C1C]/10 pt-4">
                <div className="w-10 h-10 bg-[#1B1C1C] text-[#FAF9F9] font-mono text-xs font-bold flex items-center justify-center">
                  {rec.avatar}
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-[#1B1C1C]">
                    {rec.name}
                  </span>
                  <span className="font-sans text-[10px] text-[#1B1C1C]/50 font-semibold tracking-wider uppercase">
                    {rec.role} / {rec.company}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Ready to build something together? */}
      <section className="bg-[#1B1C1C] text-[#FAF9F9] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg">
          <span className="font-mono text-[9px] text-[#0047FF] font-bold tracking-widest uppercase">
            SECURE COLLABORATION
          </span>
          <h2 className="font-serif text-2xl font-bold tracking-tight">
            Ready to design real-time systems?
          </h2>
          <p className="font-sans text-xs text-[#FAF9F9]/75 leading-relaxed">
            I am currently open to new contracting or full-time opportunities. Drop a query to discuss sync protocols or stream layouts.
          </p>
        </div>
        <div>
          <button 
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-6 py-4 bg-[#FAF9F9] hover:bg-[#0047FF] hover:text-[#FAF9F9] text-[#1B1C1C] text-xs font-bold tracking-widest transition-all uppercase whitespace-nowrap transform active:scale-95 cursor-pointer"
            id="about-cta-btn"
          >
            GET IN TOUCH
          </button>
        </div>
      </section>

    </motion.div>
  );
};
