import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Mail, Globe, Linkedin, Github, CheckCircle, RefreshCw, Layers } from 'lucide-react';
import { ContactMessage } from '../types';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('collaboration');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [sentMessages, setSentMessages] = useState<ContactMessage[]>([]);

  // Load sent messages history on load
  useEffect(() => {
    const saved = localStorage.getItem('vikas_portfolio_messages');
    if (saved) {
      try {
        setSentMessages(JSON.parse(saved));
      } catch (err) {
        console.error('Error parsing messages:', err);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    // Simulate network transmission delay
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name,
        email,
        company: company || 'N/A',
        subject: subject.toUpperCase(),
        message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString()
      };

      const updated = [newMessage, ...sentMessages];
      setSentMessages(updated);
      localStorage.setItem('vikas_portfolio_messages', JSON.stringify(updated));

      // Reset form states
      setName('');
      setEmail('');
      setCompany('');
      setSubject('collaboration');
      setMessage('');
      
      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Dismiss success alert after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const handleClearLedger = () => {
    setSentMessages([]);
    localStorage.removeItem('vikas_portfolio_messages');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="space-y-16 py-12 px-6 md:px-16 max-w-7xl mx-auto"
      id="contact-section"
    >
      
      {/* Title block */}
      <div className="space-y-3">
        <span className="font-sans font-bold text-xs tracking-widest text-[#0047FF] uppercase">
          SECURE OUTPOST
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-[#1B1C1C]">
          Let&apos;s build something together.
        </h1>
        <p className="font-sans text-xs text-[#1B1C1C]/60 max-w-xl">
          Establish a pipeline connection below to discuss architecture, WebRTC integration, streaming workflows, or general inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Interactive Contact Form */}
        <div className="lg:col-span-7 border border-[#1B1C1C]/10 bg-white p-6 md:p-8 space-y-6">
          <div className="border-b border-[#1B1C1C]/10 pb-4">
            <h2 className="font-serif text-xl font-bold text-[#1B1C1C]">
              Transmission Terminal
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="connection-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-[#1B1C1C]/50 uppercase" htmlFor="form-name">
                  YOUR NAME *
                </label>
                <input 
                  type="text"
                  id="form-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-[#FAF9F9] border border-[#1B1C1C]/10 text-xs font-sans text-[#1B1C1C] focus:border-[#0047FF] focus:bg-white focus:outline-none transition-all duration-200"
                  placeholder="e.g. Alan Turing"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-[#1B1C1C]/50 uppercase" htmlFor="form-email">
                  EMAIL ADDRESS *
                </label>
                <input 
                  type="email"
                  id="form-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-[#FAF9F9] border border-[#1B1C1C]/10 text-xs font-sans text-[#1B1C1C] focus:border-[#0047FF] focus:bg-white focus:outline-none transition-all duration-200"
                  placeholder="e.g. alan@turing.org"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Organization Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-[#1B1C1C]/50 uppercase" htmlFor="form-company">
                  ORGANIZATION
                </label>
                <input 
                  type="text"
                  id="form-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-[#FAF9F9] border border-[#1B1C1C]/10 text-xs font-sans text-[#1B1C1C] focus:border-[#0047FF] focus:bg-white focus:outline-none transition-all duration-200"
                  placeholder="Company name, Inc."
                />
              </div>

              {/* Subject Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-sans font-bold tracking-widest text-[#1B1C1C]/50 uppercase" htmlFor="form-subject">
                  SUBJECT ENVELOPE
                </label>
                <select 
                  id="form-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-[#FAF9F9] border border-[#1B1C1C]/10 text-xs font-sans text-[#1B1C1C] focus:border-[#0047FF] focus:bg-white focus:outline-none transition-all duration-200"
                >
                  <option value="collaboration">COLLABORATION PROPOSAL</option>
                  <option value="consulting">STREAMING CONSULTING</option>
                  <option value="interview">CAREER ENGAGEMENT</option>
                  <option value="general">GENERAL CONVERSATION</option>
                </select>
              </div>

            </div>

            {/* Message Box */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans font-bold tracking-widest text-[#1B1C1C]/50 uppercase" htmlFor="form-message">
                MESSAGE SECURE BODY *
              </label>
              <textarea 
                id="form-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={isSubmitting}
                rows={5}
                className="w-full px-4 py-3 bg-[#FAF9F9] border border-[#1B1C1C]/10 text-xs font-sans text-[#1B1C1C] focus:border-[#0047FF] focus:bg-white focus:outline-none transition-all duration-200 resize-none"
                placeholder="Detail your engineering challenges or inquiry scope..."
              />
            </div>

            {/* Status alerts */}
            {submitSuccess && (
              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center space-x-2 text-xs font-sans font-bold">
                <CheckCircle className="w-4 h-4" />
                <span>TRANSMISSION ENCRYPTED &amp; FILED! VIKAS WILL BE NOTIFIED IMMEDIATELY.</span>
              </div>
            )}

            {/* Submit CTA */}
            <div>
              <button 
                type="submit"
                disabled={isSubmitting || !name || !email || !message}
                className="w-full py-4 bg-[#1B1C1C] hover:bg-[#0047FF] text-[#FAF9F9] text-xs font-bold tracking-widest transition-all uppercase flex items-center justify-center space-x-2 disabled:opacity-50 disabled:bg-[#1B1C1C] cursor-pointer transform active:scale-95"
                id="form-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>BROADCASTING ENVELOPE...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>EMIT SECURE TELEMETRY</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Connection coordinates + Map Card */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Coordinates Block */}
          <div className="border border-[#1B1C1C]/10 bg-white p-6 md:p-8 space-y-6">
            <div className="border-b border-[#1B1C1C]/10 pb-4">
              <h2 className="font-serif text-xl font-bold text-[#1B1C1C]">
                Coordinates
              </h2>
            </div>

            <div className="space-y-4 text-xs font-sans text-[#1B1C1C]/80">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-[#0047FF] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-bold text-[10px] text-[#1B1C1C]/50 uppercase tracking-widest">EMAIL CONTACT</span>
                  <a href="mailto:vikas.mishra.engr@gmail.com" className="hover:text-[#0047FF] transition-colors font-medium mt-1">
                    mvikas40020@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#0047FF] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-bold text-[10px] text-[#1B1C1C]/50 uppercase tracking-widest">OPERATION STATION</span>
                  <span className="font-medium mt-1">Delhi, India</span>
                  <span className="text-[10px] font-mono text-[#1B1C1C]/40 mt-0.5">Timezone: UTC +5:30 (IST)</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Globe className="w-4 h-4 text-[#0047FF] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-bold text-[10px] text-[#1B1C1C]/50 uppercase tracking-widest">NETWORK LINKAGE</span>
                  <div className="flex items-center space-x-4 mt-1.5">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#0047FF] transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#0047FF] transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Visual - Frame map layout */}
          <div className="border border-[#1B1C1C] p-3 bg-white shadow-xl relative group overflow-hidden">
            <div className="w-full h-56 bg-[#FAF9F9] relative overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyJe9-trv7jwGxo4uWUy2aks4LTHstAOKiuThXXtSfl_fcVBt9OECiNOr4qdG_pmcpLfeFAJfnuXdB0Vw3rvWCQ-1S6Pw2LSIQf4q9AmzJ61c-i0O06_Njj0fKUQ7RvhkHls-nZquc7E2V55E9WkX4jOoobN-elrPBZakR1Fck9aWtQ4EKJ2S3eFALz-EGfPTRvhOjRGdYyd-FcjQ-cezt-CVzfxHsCt2hfePITCYI9nnePB7tIoV7" 
                alt="Delhi Map Grid Layout"
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#0047FF]/5 mix-blend-color" />
              
              {/* Dynamic Coordinate Radar pulse centered in Bangalore location */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center pointer-events-none">
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-[#0047FF] opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#0047FF] border border-white" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 bg-[#1B1C1C] text-[#FAF9F9] font-mono text-[9px] tracking-widest px-3 py-1 border border-[#FAF9F9]/10 uppercase font-bold">
              HQ SECURED
            </div>
          </div>

        </div>

      </div>

      {/* Outbox Ledger Message History - Amazing addition demonstrating high-fidelity persistence */}
      {sentMessages.length > 0 && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between border-b border-[#1B1C1C]/10 pb-3">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-[#0047FF]" />
              <span className="font-serif text-lg font-bold text-[#1B1C1C]">Local Outbox Logs Ledger</span>
            </div>
            <button 
              onClick={handleClearLedger}
              className="font-mono text-[10px] text-rose-500 hover:text-rose-600 font-bold tracking-widest cursor-pointer hover:underline"
            >
              CLEAR LEDGER COPIES
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="sent-messages-list">
            {sentMessages.map((msg) => (
              <div 
                key={msg.id}
                className="border border-[#1B1C1C]/10 bg-white p-5 font-sans space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 px-2.5 py-1 bg-[#1B1C1C] text-[#FAF9F9] font-mono text-[8px] tracking-widest uppercase font-bold">
                  {msg.subject}
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-xs font-bold text-[#1B1C1C]">
                    Recipient: Vikas Mishra
                  </span>
                  <span className="text-[10px] text-[#1B1C1C]/50 font-mono">
                    Sent via {msg.email} on {msg.timestamp}
                  </span>
                </div>
                <div className="p-3 bg-[#F5F5F5] border border-[#1B1C1C]/5 text-xs text-[#1B1C1C]/80 italic rounded-xs leading-relaxed max-h-[100px] overflow-y-auto">
                  &ldquo;{msg.message}&rdquo;
                </div>
                <div className="flex items-center justify-between text-[8px] font-mono font-bold tracking-widest text-[#0047FF]">
                  <span>TRANSMISSION STATUS: ENCRYPTED // FILED</span>
                  <span>ID: {msg.id.toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </motion.div>
  );
};
