import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight, 
  FileText, 
  Scale, 
  Globe, 
  Briefcase, 
  Search, 
  Database,
  BarChart,
  Lock,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PracticeAreas = () => {
  const areas = [
    { 
      title: 'Corporate Law', 
      desc: 'Complex regulatory and transactional guidance for global enterprises.', 
      details: ['Cross-border compliance', 'Sovereign wealth advisory', 'Institutional structuring'],
      icon: <Globe className="h-8 w-8" />
    },
    { 
      title: 'Strategic Litigation', 
      desc: 'High-stakes advocacy and dispute resolution in international courts.', 
      details: ['Appellate advocacy', 'Class action defense', 'Crisis management'],
      icon: <Scale className="h-8 w-8" />
    },
    { 
      title: 'Intellectual Property', 
      desc: 'Protection and monetization of digital and physical assets.', 
      details: ['Patent portfolio curation', 'Trade secret preservation', 'IP monetization'],
      icon: <Database className="h-8 w-8" />
    },
    { 
      title: 'Employment Law', 
      desc: 'Strategic workplace compliance and executive representation.', 
      details: ['Executive compensation', 'Workplace compliance audit', 'Internal investigations'],
      icon: <Briefcase className="h-8 w-8" />
    },
    { 
      title: 'Mergers & Acquisitions', 
      desc: 'Expert advisory for cross-border transactions and due diligence.', 
      details: ['Hostile takeover defense', 'LBO structuring', 'Strategic integration'],
      icon: <Zap className="h-8 w-8" />
    },
    { 
      title: 'Global Compliance', 
      desc: 'Regulatory framework management and risk mitigation strategies.', 
      details: ['Sanctions compliance', 'ESG regulatory strategy', 'Anti-corruption protocol'],
      icon: <ShieldCheck className="h-8 w-8" />
    },
  ];

  return (
    <div className="pt-20 bg-white min-h-screen font-sans border-t border-legal-gray-100">
      <section className="bg-legal-gray-900 border-b border-white/5 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_100%)]"></div>
        <div className="absolute top-10 left-10 p-24 opacity-5 -rotate-12 pointer-events-none">
           <Scale className="h-64 w-64 text-white" />
        </div>
        <div className="section-container relative z-10 px-6 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="flex items-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-8">
               <ShieldCheck className="h-4 w-4 mr-3" />
               The Expertise Register
            </div>
            <h1 className="text-4xl md:text-8xl font-serif font-bold text-white mb-10 uppercase tracking-tighter italic">Strategic <span className="text-legal-navy underline decoration-legal-navy/10 italic font-serif">Domains</span></h1>
            <p className="text-lg md:text-2xl text-legal-gray-400 font-sans max-w-3xl leading-relaxed italic font-light border-l-2 border-legal-navy/30 pl-8 md:pl-12">
               Precision counsel for complex global challenges. Our domains represent the frontier of high-stakes legal practice.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 overflow-hidden px-6">
        <div className="section-container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
            {areas.map((area, index) => (
              <motion.div 
                key={area.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group p-10 md:p-12 border border-legal-gray-100 bg-legal-gray-50 transition-all duration-700 hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(31,71,136,0.15)] hover:border-transparent flex flex-col justify-between min-h-[500px] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-2 h-0 group-hover:h-full bg-legal-navy transition-all duration-1000 opacity-20"></div>
                <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-10 transition-all duration-1000 rotate-12 group-hover:translate-x-4 group-hover:-translate-y-4">
                   {area.icon}
                </div>
                
                <div className="relative z-10">
                   <div className="mb-10 p-6 bg-white flex items-center justify-center text-legal-navy group-hover:bg-legal-navy group-hover:text-white transition-all duration-700 shadow-2xl w-fit border border-legal-gray-50 group-hover:border-transparent">
                     {area.icon}
                   </div>
                   <h3 className="text-3xl font-serif font-bold mb-8 text-legal-gray-900 uppercase tracking-tighter italic group-hover:text-legal-navy transition-colors">{area.title}</h3>
                   <p className="text-legal-gray-500 mb-10 font-sans leading-relaxed text-sm md:text-base font-light italic border-b border-legal-gray-100 pb-10 group-hover:text-legal-gray-700 transition-colors">{area.desc}</p>
                   <ul className="space-y-4">
                      {area.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center text-[10px] font-bold text-legal-gray-400 uppercase tracking-widest group-hover:text-legal-gray-900 transition-colors">
                           <ChevronRight className="h-3.5 w-3.5 text-legal-navy mr-4 opacity-50 group-hover:opacity-100" />
                           {detail}
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="mt-12 text-[10px] font-bold text-legal-navy flex items-center justify-between uppercase tracking-widest group-hover:translate-x-2 transition-all duration-700 border-t border-legal-gray-100 pt-8 group-hover:border-legal-navy/10">
                   Access Protocol Detail
                   <ArrowRight className="h-4 w-4 bg-legal-gray-100 group-hover:bg-legal-navy group-hover:text-white p-1 rounded-full transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-legal-gray-900 text-white relative overflow-hidden shadow-[inset_0_20px_40px_rgba(0,0,0,0.5)]">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         <div className="section-container relative z-10 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-16 md:space-y-0">
            <div className="max-w-2xl">
               <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8 uppercase tracking-tighter italic leading-none">Ready for <span className="text-legal-navy underline decoration-legal-navy/20 italic">Engagement?</span></h2>
               <p className="text-lg md:text-xl text-legal-gray-400 font-sans font-light italic leading-relaxed border-l-2 border-legal-navy/30 pl-8 md:pl-12">
                  Initiate a secure inquiry to discuss your strategic objectives with our global partnership council.
               </p>
            </div>
            <Link to="/contact" className="px-12 py-6 bg-legal-navy text-white text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-white hover:text-legal-gray-900 transition-all duration-700 shadow-2xl flex items-center group">
               Private Consultation <ArrowRight className="ml-6 h-4 w-4 group-hover:translate-x-2 transition-transform" />
            </Link>
         </div>
      </section>
    </div>
  );
};

export default PracticeAreas;
