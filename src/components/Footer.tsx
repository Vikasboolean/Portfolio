import React, { useState, useEffect } from 'react';
import { Linkedin, Github, MessageSquare, Clock } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setUtcTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B1C1C] text-[#FAF9F9] border-t border-[#FAF9F9]/10 px-6 md:px-16 py-12" id="site-footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pb-12 border-b border-[#FAF9F9]/10">
          
          {/* Column 1: Info */}
          <div className="flex flex-col space-y-3">
            <span className="font-sans font-bold text-xs tracking-widest text-[#FAF9F9]/40 uppercase">
              Vikas Mishra
            </span>
            <span className="font-serif text-lg italic text-[#FAF9F9]/80 max-w-sm">
              Engineering with precision, purpose, and visual poetry.
            </span>
          </div>

          {/* Column 2: Navigation map */}
          <div className="flex flex-col space-y-4">
            <span className="font-sans font-bold text-xs tracking-widest text-[#FAF9F9]/40 uppercase">
              NAVIGATION
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-[#FAF9F9]/70">
              <button 
                onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left hover:text-[#0047FF] transition-colors py-1 cursor-pointer"
              >
                HOME
              </button>
              <button 
                onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left hover:text-[#0047FF] transition-colors py-1 cursor-pointer"
              >
                ABOUT
              </button>
              <button 
                onClick={() => { setActiveTab('work'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left hover:text-[#0047FF] transition-colors py-1 cursor-pointer"
              >
                WORK
              </button>
              <button 
                onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left hover:text-[#0047FF] transition-colors py-1 cursor-pointer"
              >
                CONTACT
              </button>
            </div>
          </div>

          {/* Column 3: Live Status */}
          <div className="flex flex-col space-y-4">
            <span className="font-sans font-bold text-xs tracking-widest text-[#FAF9F9]/40 uppercase">
              SYSTEM STATUS
            </span>
            <div className="flex flex-col space-y-2 text-xs text-[#FAF9F9]/70">
              <div className="flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-[#0047FF]" />
                <span className="font-mono">{utcTime ? `${utcTime} UTC` : 'CALCULATING...'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono">ONLINE & READY FOR COLLABORATION</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-[#FAF9F9]/40 font-mono space-y-4 sm:space-y-0">
          <div>
            <span>&copy; {currentYear} VIKAS MISHRA. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-[#FAF9F9] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-[#FAF9F9] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href="https://dribbble.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-[#FAF9F9] transition-colors"
              aria-label="Dribbble Profile"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
