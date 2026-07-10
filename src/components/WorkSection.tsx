import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Terminal as TerminalIcon, Cpu, Layers } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { TerminalPlayground } from './TerminalPlayground';

interface WorkSectionProps {
  setSelectedProject: (project: Project) => void;
  setActiveTab: (tab: string) => void;
}

type FilterCategory = 'all' | 'web' | 'realtime' | 'multimedia';

export const WorkSection: React.FC<WorkSectionProps> = ({ setSelectedProject, setActiveTab }) => {
  const [filter, setFilter] = useState<FilterCategory>('all');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const filterOptions: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: 'ALL PROJECTS' },
    { id: 'web', label: 'WEB APPS' },
    { id: 'realtime', label: 'REAL-TIME' },
    { id: 'multimedia', label: 'MULTIMEDIA' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="space-y-16 py-12 px-6 md:px-16 max-w-7xl mx-auto"
      id="work-section"
    >
      
      {/* Page Title Header */}
      <div className="space-y-3">
        <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
          ENGINEERING REGISTRY
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-[#1B1C1C]">
          Selected Engineering Projects.
        </h1>
        <p className="font-sans text-xs text-[#1B1C1C]/60 max-w-xl">
          A showcase of high-performance real-time applications, featuring adaptive sync protocols, optimized memory management, and robust offline architectures.
        </p>
      </div>

      {/* Filter Navigation Bar */}
      <div className="flex flex-wrap gap-2 md:gap-4 border-b border-[#1B1C1C]/10 pb-4" id="project-filters">
        {filterOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setFilter(opt.id)}
            className={`px-4 py-2 text-[10px] font-sans font-bold tracking-widest transition-all uppercase duration-200 cursor-pointer ${
              filter === opt.id 
                ? 'bg-[#1B1C1C] text-[#FAF9F9]' 
                : 'bg-transparent text-[#1B1C1C] hover:bg-[#1B1C1C]/5'
            }`}
            id={`filter-${opt.id}`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Projects Grid Container with Dynamic Entry Layout */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        id="projects-grid"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="border border-[#1B1C1C]/10 bg-white hover:border-[#1B1C1C] transition-all flex flex-col justify-between group"
              id={`project-card-${project.id}`}
            >
              
              {/* Card Media Header */}
              <div className="w-full h-52 bg-[#FAF9F9] border-b border-[#1B1C1C]/10 overflow-hidden relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#1B1C1C] text-[#FAF9F9] font-mono text-[9px] tracking-widest px-2 py-1 border border-[#FAF9F9]/15">
                  {project.category.toUpperCase()}
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#1B1C1C]/50">
                    <span>{project.role.toUpperCase()}</span>
                    <span>{project.duration}</span>
                  </div>
                  <h2 className="font-serif text-lg font-bold text-[#1B1C1C] leading-snug group-hover:text-[#0047FF] transition-colors">
                    {project.title}
                  </h2>
                  <p className="font-sans text-xs text-[#1B1C1C]/70 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Tech stack Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-0.5 bg-[#F5F5F5] border border-[#1B1C1C]/10 font-mono text-[9px] text-[#1B1C1C] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-1.5 py-0.5 font-mono text-[9px] text-[#1B1C1C]/40 font-bold">
                        +{project.techStack.length - 3} MORE
                      </span>
                    )}
                  </div>

                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 bg-transparent border border-[#1B1C1C] group-hover:bg-[#1B1C1C] group-hover:text-[#FAF9F9] text-[#1B1C1C] text-[10px] font-sans font-bold tracking-widest transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>EXPLORE ARCHITECTURE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Terminal Play Quote Frame & Live Console */}
      <section className="space-y-6 pt-8">
        <div className="border border-[#1B1C1C]/10 bg-white p-8 space-y-6">
          <div className="flex flex-col items-center justify-center text-center space-y-3 max-w-xl mx-auto pb-6 border-b border-[#1B1C1C]/10">
            <div className="w-10 h-10 bg-[#1B1C1C] flex items-center justify-center text-white">
              <TerminalIcon className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="font-serif italic text-lg text-[#1B1C1C] leading-normal">
              &ldquo;Code is poetry when written with precision and intent.&rdquo;
            </p>
            <span className="font-sans font-bold text-[10px] tracking-widest text-[#1B1C1C]/50 uppercase">
              MISHRA REALTIME LABORATORY
            </span>
          </div>

          {/* Interactive Shell terminal block */}
          <div className="max-w-3xl mx-auto space-y-2">
            <div className="flex items-center justify-between text-xs text-[#1B1C1C]/60 font-mono px-1">
              <span>ACTIVE CONNECTION: RECT_TTY02</span>
              <span className="animate-pulse flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>TERMINAL ONLINE</span>
              </span>
            </div>
            <TerminalPlayground />
          </div>
        </div>
      </section>

      {/* Connection CTA Section */}
      <section className="bg-[#FAF9F9] border border-[#1B1C1C]/10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg">
          <span className="font-sans font-bold text-[10px] tracking-widest text-[#0047FF] uppercase">
            SECURE ROUTING INITIATED
          </span>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1B1C1C]">
            Ready to deploy enterprise streaming?
          </h2>
          <p className="font-sans text-xs text-[#1B1C1C]/60 leading-relaxed">
            Let’s engineer customized media solutions, peer sync infrastructures, or robust real-time communication bridges for your stack.
          </p>
        </div>
        <div>
          <button 
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-6 py-4 bg-[#1B1C1C] hover:bg-[#0047FF] text-[#FAF9F9] text-xs font-bold tracking-widest transition-colors uppercase whitespace-nowrap transform active:scale-95 cursor-pointer"
            id="work-cta-btn"
          >
            START DIALOGUE
          </button>
        </div>
      </section>

    </motion.div>
  );
};
