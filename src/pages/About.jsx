import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, ChevronRight, Globe, Database, Scale, Users, History, Award, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutImg from '../assets/hero.png';

const About = () => {
  return (
    <div className="pt-20 bg-white min-h-screen font-sans border-t border-legal-gray-100 overflow-hidden">
      <section className="bg-legal-gray-900 border-b border-white/5 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_100%)]"></div>
        <div className="absolute top-10 left-10 p-24 opacity-5 -rotate-12 pointer-events-none">
           <History className="h-64 w-64 text-white" />
        </div>
        <div className="section-container relative z-10 px-6 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="flex items-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-8">
               <ShieldCheck className="h-4 w-4 mr-3" />
               The Heritage Ledger
            </div>
            <h1 className="text-4xl md:text-8xl font-serif font-bold text-white mb-10 uppercase tracking-tighter italic leading-none">Global <span className="text-legal-navy underline decoration-legal-navy/10 italic font-serif">Authority</span> In Strategic <span className="text-legal-navy underline decoration-legal-navy/10 italic font-serif">Advocacy</span></h1>
            <p className="text-lg md:text-2xl text-legal-gray-400 font-sans max-w-3xl leading-relaxed italic font-light border-l-2 border-legal-navy/30 pl-8 md:pl-12">
               Established 1974. A legacy of surgical precision and unwavering confidentiality for the world's most sensitive legal matters.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-36 px-6">
        <div className="section-container max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 md:gap-32 items-center">
             <div className="lg:w-1/2 relative">
                <div className="absolute -top-10 -left-10 p-24 opacity-10 rotate-12 bg-legal-navy/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 p-6 md:p-10 border-8 border-legal-gray-50 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-[1.05] group cursor-pointer shadow-2xl">
                   <div className="absolute inset-0 border-2 border-legal-navy/10 translate-x-10 translate-y-10 -z-10 group-hover:translate-x-14 group-hover:translate-y-14 transition-all duration-700"></div>
                   <img 
                      src={aboutImg} 
                      alt="Our Heritage" 
                      className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                   />
                </div>
             </div>
             <div className="lg:w-1/2 space-y-12">
                <div className="inline-flex items-center space-x-4 text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-4">
                   <History className="h-4 w-4" />
                   <span>The Foundation Profile</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-legal-gray-900 mb-10 uppercase tracking-tighter italic leading-[1.1]">The Lex <span className="text-legal-navy underline decoration-legal-navy/10">Architecture</span></h2>
                <p className="text-lg md:text-xl text-legal-gray-500 font-sans leading-relaxed font-light italic border-l-2 border-legal-gray-100 pl-8 mb-10">
                   "Precision is our only standard." LegalEdge Associates was founded on the principle that high-stakes legal challenges require more than advocacy—they require surgical business foresight.
                </p>
                <div className="space-y-10 group">
                   <div className="flex items-start">
                      <div className="p-4 bg-legal-gray-50 text-legal-navy mr-8 group-hover:bg-legal-navy group-hover:text-white transition-all shadow-xl group-hover:rotate-6 duration-500"><Quote className="h-6 w-6" /></div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-legal-gray-900 mb-2">Our Strategic Intent</div>
                        <p className="text-xs md:text-sm text-legal-gray-500 font-sans font-light italic leading-relaxed group-hover:text-legal-gray-900 transition-colors">"To serve as the definitive guard for the world's most sensitive commercial and political interests through expert legal architecture."</p>
                      </div>
                   </div>
                   <div className="flex items-start group">
                      <div className="p-4 bg-legal-gray-50 text-legal-navy mr-8 group-hover:bg-legal-navy group-hover:text-white transition-all shadow-xl group-hover:rotate-6 duration-500"><ShieldCheck className="h-6 w-6" /></div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-legal-gray-900 mb-2">The Confidential Protocol</div>
                        <p className="text-xs md:text-sm text-legal-gray-500 font-sans font-light italic leading-relaxed group-hover:text-legal-gray-900 transition-colors">"An ironclad commitment to principal anonymity and information security, establishing diplomatic-level protection for every transaction."</p>
                      </div>
                   </div>
                </div>
                <div className="pt-10 border-t border-legal-gray-50">
                   <Link to="/contact" className="btn-primary py-5 px-10 text-[10px] tracking-[0.4em] font-bold flex items-center group w-fit">
                      Consult with Principals <ArrowRight className="ml-5 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                   </Link>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36 bg-legal-gray-50 border-y border-legal-gray-100 px-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-24 opacity-5 rotate-12 pointer-events-none">
            <Globe className="h-64 w-64 text-legal-navy" />
         </div>
         <div className="section-container max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="text-[11px] font-bold text-legal-navy uppercase tracking-[0.4em] mb-4">Strategic Milestones</div>
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-legal-gray-900 mb-10 uppercase tracking-tighter italic leading-none">A Legacy <span className="text-legal-navy underline decoration-legal-navy/10 italic">Established</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 w-full mt-24">
               {[
                 { year: '1974', title: 'The Genesis', desc: 'Jonathan Sterling establishes the firm in Lower Manhattan.' },
                 { year: '1985', title: 'Global Reach', desc: 'First European headquarters established in Geneva.' },
                 { year: '2008', title: 'Crisis Response', desc: 'Definitive counsel for sovereign-level financial integrations.' },
                 { year: '2021', title: 'Digital Frontier', desc: 'Inauguration of the Lex Intelligence Security Division.' }
               ].map((m, i) => (
                 <div key={i} className="flex flex-col items-center text-center group">
                    <div className="text-4xl md:text-5xl font-serif font-bold text-legal-navy/20 group-hover:text-legal-navy transition-all duration-700 font-sans tracking-tighter mb-4 italic">{m.year}</div>
                    <h3 className="text-xl font-bold font-serif mb-4 uppercase tracking-tighter italic text-legal-gray-800">{m.title}</h3>
                    <div className="h-0.5 w-10 bg-legal-navy mb-6 group-hover:w-20 transition-all duration-500 opacity-20 group-hover:opacity-100"></div>
                    <p className="text-xs md:text-sm text-legal-gray-400 font-sans font-light italic leading-relaxed group-hover:text-legal-gray-600 transition-colors">{m.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <section className="py-24 md:py-40 bg-white px-6">
         <div className="section-container max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-24 md:mb-32">
               <div className="max-w-3xl text-center md:text-left">
                  <div className="text-[11px] font-bold text-legal-navy uppercase tracking-[0.4em] mb-4">Master Councillors</div>
                  <h2 className="text-4xl md:text-7xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-tighter leading-none italic">The Senior <span className="text-legal-navy underline decoration-legal-navy/10 italic">Partnership</span></h2>
                  <p className="text-lg md:text-xl text-legal-gray-500 font-sans font-light italic leading-relaxed border-l-2 border-legal-gray-100 pl-8">Expert advocacy delivered by the most respected principals in global law.</p>
               </div>
               <Link to="/attorneys" className="mt-12 md:mt-0 text-[11px] font-bold text-legal-navy flex items-center group uppercase tracking-[0.4em] border-b border-legal-navy/10 pb-2 hover:border-legal-navy transition-all duration-500">
                  View Council Register <ArrowRight className="ml-5 h-4 w-4 group-hover:translate-x-2 transition-transform" />
               </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-20">
               {[
                 { icon: <Award className="h-10 w-10" />, title: 'Landmark Precedence', desc: 'Representing clients in some of the most complex high court litigation in history.' },
                 { icon: <Database className="h-10 w-10" />, title: 'Intelligence Focus', desc: 'Integrating modern data intelligence with traditional legal advocacy.' },
                 { icon: <ShieldCheck className="h-10 w-10" />, title: 'Bespoke Counsel', desc: 'A dedicated team architecture designed for each principal objective.' }
               ].map((item, i) => (
                 <div key={i} className="flex flex-col items-center text-center group">
                    <div className="mb-10 p-8 bg-legal-gray-50 text-legal-navy border border-legal-gray-100 group-hover:bg-legal-navy group-hover:text-white transition-all transform shadow-2xl group-hover:scale-[1.1] duration-700">
                       {item.icon}
                    </div>
                    <h3 className="text-2xl font-bold font-serif mb-6 uppercase tracking-tighter italic text-legal-gray-800">{item.title}</h3>
                    <p className="text-xs md:text-sm text-legal-gray-400 font-sans font-light italic leading-relaxed group-hover:text-legal-gray-600 transition-colors">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;
