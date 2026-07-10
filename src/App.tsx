/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { TopNavBar } from './components/TopNavBar';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetailDrawer } from './components/ProjectDetailDrawer';
import { Project } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeSection 
            key="home"
            setActiveTab={setActiveTab} 
            setSelectedProject={setSelectedProject} 
          />
        );
      case 'work':
        return (
          <WorkSection 
            key="work"
            setSelectedProject={setSelectedProject} 
            setActiveTab={setActiveTab}
          />
        );
      case 'about':
        return (
          <AboutSection 
            key="about"
            setActiveTab={setActiveTab} 
          />
        );
      case 'contact':
        return (
          <ContactSection 
            key="contact"
          />
        );
      default:
        return (
          <HomeSection 
            key="home"
            setActiveTab={setActiveTab} 
            setSelectedProject={setSelectedProject} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF9F9] text-[#1B1C1C] relative selection:bg-[#0047FF] selection:text-[#FAF9F9]" id="app-viewport">
      {/* Top Header Navigation */}
      <TopNavBar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area - Slide animations on route transition */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {renderActiveSection()}
        </AnimatePresence>
      </main>

      {/* Global Interactive Project Detailed Slider Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailDrawer 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      {/* Footer Navigation */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}

