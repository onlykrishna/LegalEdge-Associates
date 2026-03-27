import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, ExternalLink, ShieldCheck, Lock } from 'lucide-react';
import logoWhite from '../assets/logo-white.png';

const Footer = () => {
  return (
    <footer className="bg-legal-gray-900 text-white pt-24 pb-12 font-sans border-t border-legal-gray-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-24 opacity-5 pointer-events-none">
         <ShieldCheck className="h-64 w-64 text-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-20 pb-20 border-b border-white/5">
          <div className="flex flex-col space-y-8 col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 group">
              <img src={logoWhite} alt="Logo" className="h-11 w-auto mix-blend-screen transition-transform duration-500 group-hover:scale-110" />
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-white tracking-tight">LegalEdge</span>
                <span className="text-[8px] font-sans font-bold uppercase tracking-[0.4em] text-legal-gray-400">Associates</span>
              </div>
            </Link>
            <p className="text-legal-gray-400 text-xs md:text-sm leading-relaxed max-w-xs italic font-light">
              "Excellence as standard since 1974." Strategic advocacy and surgical legal foresight for the global elite.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-legal-navy transition-all duration-500 transform hover:scale-125"><Share2 className="h-5 w-5" /></a>
              <a href="#" className="hover:text-legal-navy transition-all duration-500 transform hover:scale-125"><ExternalLink className="h-5 w-5" /></a>
              <a href="#" className="hover:text-legal-navy transition-all duration-500 transform hover:scale-125"><Lock className="h-5 w-5" /></a>
            </div>
          </div>

          <div className="flex flex-col space-y-8">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.4em] border-b border-legal-navy/30 pb-4 inline-block w-fit">Practice Areas</h4>
            <div className="grid grid-cols-1 gap-4">
              {['Corporate Law', 'Strategic Litigation', 'Intellectual Property', 'Employment Law', 'M&A Advisors', 'Global Compliance'].map((area) => (
                <Link key={area} to="/practice-areas" className="hover:text-white transition-all duration-300 text-legal-gray-400 hover:translate-x-2 text-xs uppercase tracking-widest font-bold font-sans">
                  {area}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-8">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.4em] border-b border-legal-navy/30 pb-4 inline-block w-fit">Foundation</h4>
            <div className="grid grid-cols-1 gap-4">
              {[
                { name: 'About the Firm', path: '/about' },
                { name: 'Our Attorneys', path: '/attorneys' },
                { name: 'Case Register', path: '/case-results' },
                { name: 'Secure Client Portal', path: '/admin/login' },
                { name: 'Privacy Policy', path: '/privacy-policy' },
                { name: 'Terms of Service', path: '/terms-of-service' },
              ].map((link) => (
                <Link key={link.name} to={link.path} className="hover:text-white transition-all duration-300 text-legal-gray-400 hover:translate-x-2 text-xs uppercase tracking-widest font-bold font-sans">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-8 lg:col-span-1">
             <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.4em] border-b border-legal-navy/30 pb-4 inline-block w-fit">Contact</h4>
             <div className="flex flex-col space-y-6 pt-4">
               <div className="flex items-start group cursor-pointer">
                 <div className="p-3 bg-white/5 text-legal-navy mr-4 group-hover:bg-legal-navy group-hover:text-white transition-all duration-500 shadow-xl border border-white/10"><MapPin className="h-4 w-4" /></div>
                 <div>
                    <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 mb-1">Global Hub</div>
                    <div className="text-xs text-white font-serif italic tracking-wide">250 Vesey St, New York, NY</div>
                 </div>
               </div>
               <div className="flex items-start group cursor-pointer">
                 <div className="p-3 bg-white/5 text-legal-navy mr-4 group-hover:bg-legal-navy group-hover:text-white transition-all duration-500 shadow-xl border border-white/10"><Phone className="h-4 w-4" /></div>
                 <div>
                    <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 mb-1">Secure Intake</div>
                    <div className="text-xs text-white font-serif italic tracking-wide">+1 (212) 555-0198</div>
                 </div>
               </div>
               <div className="flex items-start group cursor-pointer">
                 <div className="p-3 bg-white/5 text-legal-navy mr-4 group-hover:bg-legal-navy group-hover:text-white transition-all duration-500 shadow-xl border border-white/10"><Mail className="h-4 w-4" /></div>
                 <div>
                    <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 mb-1">Confidential Inquiry</div>
                    <div className="text-xs text-white font-serif italic tracking-wide uppercase">private@legaledge.com</div>
                 </div>
               </div>
             </div>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] text-legal-gray-500 font-bold uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} LegalEdge Associates. Confidential communication ledger.</p>
          <div className="flex space-x-8 mt-8 md:mt-0 items-center">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Charter</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Usage Protocol</Link>
            <a href="https://scalvicon-9bf2f.web.app/" target="_blank" rel="noopener noreferrer" className="flex items-center text-white hover:text-legal-navy transition-all duration-500 group border-l border-white/10 pl-8">
              <span className="mr-3 opacity-30 group-hover:opacity-100">Architect:</span>
              <span className="font-bold tracking-[0.4em] uppercase text-[11px]">Scalvicon</span>
              <ExternalLink className="ml-3 h-3 w-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
