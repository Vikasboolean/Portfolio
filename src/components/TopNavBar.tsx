import React, { useState } from 'react';
import { Menu, X, Terminal, Cpu } from 'lucide-react';

interface TopNavBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'work', label: 'WORK' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F9]/80 backdrop-blur-md border-b border-[#1B1C1C]/10 px-6 md:px-16 py-4 transition-all duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Branding - Sharp typography */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="w-8 h-8 bg-[#1B1C1C] flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
            <Cpu className="w-4 h-4 text-[#FAF9F9]" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold text-sm tracking-widest text-[#1B1C1C] leading-none uppercase">
              Vikas Mishra
            </span>
            <span className="font-sans text-[10px] tracking-wider text-[#1B1C1C]/60 mt-1 uppercase font-semibold">
              Software Engineer
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-12" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative font-sans text-xs font-bold tracking-widest py-1 transition-colors duration-200 hover:text-[#0047FF] cursor-pointer ${
                activeTab === item.id 
                  ? 'text-[#0047FF]' 
                  : 'text-[#1B1C1C]'
              }`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0047FF]" />
              )}
            </button>
          ))}
          <button 
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 bg-[#1B1C1C] text-[#FAF9F9] text-xs font-bold tracking-widest hover:bg-[#0047FF] transition-all duration-300 transform active:scale-95"
            id="nav-cta-btn"
          >
            GET IN TOUCH
          </button>
        </nav>

        {/* Mobile Navigation Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#1B1C1C] hover:text-[#0047FF] transition-colors p-1 focus:outline-none"
          aria-label="Toggle navigation menu"
          id="mobile-nav-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-[100%] left-0 w-full bg-[#FAF9F9] border-b border-[#1B1C1C]/10 px-6 py-6 flex flex-col space-y-5 shadow-lg animate-fadeIn z-50">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left font-sans text-xs font-bold tracking-widest py-2 transition-colors ${
                activeTab === item.id ? 'text-[#0047FF]' : 'text-[#1B1C1C]'
              }`}
              id={`mobile-nav-item-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => handleNavClick('contact')}
            className="w-full py-3 bg-[#1B1C1C] text-[#FAF9F9] text-xs font-bold tracking-widest hover:bg-[#0047FF] transition-colors text-center"
            id="mobile-nav-cta-btn"
          >
            GET IN TOUCH
          </button>
        </div>
      )}
    </header>
  );
};
