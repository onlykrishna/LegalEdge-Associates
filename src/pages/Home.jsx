import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, Users, TrendingUp, ShieldCheck, Database, FileText, ChevronRight } from 'lucide-react';
import heroImg from '../assets/hero.png';
import { Link } from 'react-router-dom';

const Home = () => {
  const stats = [
    { label: 'Cases Won', value: '500+' },
    { label: 'Years Experience', value: '50+' },
    { label: 'Success Rate', value: '98%' },
  ];

  const practiceAreas = [
    { title: 'Corporate Law', description: 'Complex regulatory and transactional guidance for global enterprises.' },
    { title: 'Strategic Litigation', description: 'High-stakes advocacy and dispute resolution in international courts.' },
    { title: 'Intellectual Property', description: 'Comprehensive protection and monetization of digital and physical assets.' },
    { title: 'Employment Law', description: 'Strategic workplace compliance and executive representation.' },
    { title: 'Mergers & Acquisitions', description: 'Expert advisory for cross-border transactions and due diligence.' },
    { title: 'Regulatory Compliance', description: 'Global framework management and risk mitigation strategies.' },
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Law Office" 
            className="w-full h-full object-cover filter brightness-[0.35] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-legal-gray-900/60 to-transparent"></div>
        </div>
        
        <div className="section-container relative z-10 text-white w-full">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="max-w-4xl pt-20"
          >
            <div className="flex items-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[9px] md:text-[10px] bg-white px-4 py-2 rounded-sm mb-8 md:mb-10 inline-flex shadow-2xl">
               <ShieldCheck className="h-4 w-4 mr-3" />
               Lex Executive Foundation
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif font-bold leading-[1] mb-8 uppercase tracking-tighter">
              Defining <span className="text-legal-navy italic">Precision</span> In Strategic <span className="text-legal-navy italic">Advocacy</span>
            </h1>
            <p className="text-lg md:text-2xl text-legal-gray-300 mb-12 font-sans font-light border-l-2 border-legal-navy pl-8 md:pl-12 max-w-2xl leading-relaxed italic">
              "Excellence as standard." Dedicated advocacy for high-net-worth principals and global general counsels since 1974.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8">
              <Link to="/contact" className="px-8 py-5 bg-legal-navy text-white text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-white hover:text-legal-gray-900 transition-all duration-700 shadow-[0_20px_40px_-10px_rgba(31,71,136,0.3)] flex items-center justify-center group">
                Schedule Private Consultation
                <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link to="/practice-areas" className="px-8 py-5 border border-white/30 text-white text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-white hover:text-legal-gray-900 transition-all duration-700 flex items-center justify-center group">
                Explore Expertise
                <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform opacity-30 group-hover:opacity-100" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-24 bg-legal-gray-50 border-b border-legal-gray-100">
        <div className="section-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center md:text-left flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-4 border-l-0 md:border-l-4 border-legal-navy pl-0 md:pl-10"
              >
                <div className="text-5xl md:text-7xl font-serif font-bold text-legal-navy leading-none tracking-tighter">{stat.value}</div>
                <div className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-legal-gray-400 font-bold mb-1 md:mb-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="py-24 md:py-32 bg-white">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 md:mb-24">
            <div className="max-w-3xl text-left">
              <div className="text-[11px] font-bold text-legal-navy uppercase tracking-[0.4em] mb-4">Strategic Domains</div>
              <h2 className="text-4xl md:text-7xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-tighter leading-none italic">Our Global <span className="text-legal-navy underline decoration-legal-navy/10">Expertise</span></h2>
              <p className="text-lg md:text-xl text-legal-gray-500 font-sans max-w-2xl font-light italic border-l-2 border-legal-gray-100 pl-8">
                Providing surgical legal foresight and advocacy tailored to the complexities of modern corporate landscapes.
              </p>
            </div>
            <Link to="/practice-areas" className="mt-12 md:mt-0 text-[11px] font-bold text-legal-navy flex items-center group uppercase tracking-[0.4em] border-b border-legal-navy/10 pb-2 hover:border-legal-navy transition-all duration-500">
              View Register
              <ArrowRight className="ml-4 h-4 w-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
            {practiceAreas.map((area, index) => (
              <motion.div 
                key={area.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group p-10 md:p-12 border border-legal-gray-100 bg-legal-gray-50 transition-all duration-700 hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(31,71,136,0.1)] hover:border-transparent cursor-pointer flex flex-col justify-between min-h-[400px]"
              >
                <div>
                   <div className="mb-10 p-6 bg-white flex items-center justify-center text-legal-navy group-hover:bg-legal-navy group-hover:text-white transition-all duration-700 shadow-sm w-fit">
                     <FileText className="h-8 w-8" />
                   </div>
                   <h3 className="text-2xl font-serif font-bold mb-6 text-legal-gray-800 uppercase tracking-tight italic group-hover:text-legal-navy transition-colors">{area.title}</h3>
                   <p className="text-legal-gray-500 mb-8 font-sans leading-relaxed text-sm md:text-base font-light italic group-hover:text-legal-gray-600">{area.description}</p>
                </div>
                <div className="text-[10px] font-bold text-legal-navy flex items-center uppercase tracking-[0.3em] group-hover:translate-x-2 transition-all duration-700">
                   Discover Protocol 
                   <ChevronRight className="ml-2 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Case Results Section */}
      <section className="py-24 md:py-32 bg-legal-gray-900 border-y border-legal-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-16 opacity-5 scale-150 rotate-12">
           <Database className="h-64 w-64 text-white" />
        </div>
        
        <div className="section-container relative z-10">
          <div className="text-center mb-24">
            <div className="text-[11px] font-bold text-legal-navy uppercase tracking-[0.4em] mb-4">Confidential Archive</div>
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-8 uppercase tracking-tighter italic">Recent <span className="text-legal-navy underline decoration-legal-navy/20">Victories</span></h2>
            <p className="text-legal-gray-400 max-w-2xl mx-auto italic font-light italic border-x-2 border-legal-navy/30 px-12">"Confidentiality is the bedrock of our practice. The results below are selected segments from our verified global history."</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 mb-20 md:mb-24">
            {[
              { title: 'Corporate Contract Dispute 2024', area: 'Strategic Litigation', outcome: 'High Court Victory', id: 'LEA-2024-884-X', value: '$250M Dispute' },
              { title: 'Cross-Border M&A Transaction', area: 'Mergers & Acquisitions', outcome: 'Successful Closing', id: 'LEA-2024-112-M', value: '$1.4B Integration' }
            ].map((cs, i) => (
              <div key={i} className="bg-white/5 p-12 md:p-16 border border-white/10 group hover:bg-white transition-all duration-1000 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer overflow-hidden relative shadow-2xl">
                <div className="absolute top-0 left-0 w-2 h-full bg-legal-navy group-hover:w-full transition-all duration-700 opacity-20 group-hover:opacity-[0.03]"></div>
                <div className="relative z-10 w-full md:w-3/4 mb-10 md:mb-0">
                  <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-navy mb-5 bg-legal-navy/10 px-3 py-1 inline-block">{cs.area}</div>
                  <h3 className="text-3xl md:text-4xl font-serif font-bold text-white group-hover:text-legal-gray-900 transition-colors mb-6 uppercase tracking-tighter leading-none italic">{cs.title}</h3>
                  <div className="flex items-center space-x-8 text-[10px] font-sans text-legal-gray-500 font-bold tracking-widest uppercase">
                     <span>ID: <span className="text-white group-hover:text-legal-navy transition-colors">{cs.id}</span></span>
                     <span className="h-1 w-1 bg-legal-gray-700 rounded-full"></span>
                     <span>Value: <span className="text-white group-hover:text-legal-navy transition-colors">{cs.value}</span></span>
                  </div>
                </div>
                <div className="relative z-10 text-right flex flex-col items-end w-full md:w-auto">
                  <div className="text-xs font-bold text-legal-navy italic mb-10 md:mb-12 uppercase tracking-[0.3em] font-serif border-b-2 border-legal-navy/20 pb-2">{cs.outcome}</div>
                  <div className="p-5 md:p-6 bg-white/5 text-white shadow-2xl group-hover:bg-legal-navy group-hover:text-white transition-all transform group-hover:scale-110 duration-500">
                     <ArrowRight className="h-6 w-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/case-results" className="text-[11px] font-bold text-white uppercase tracking-[0.4em] border-b border-white/10 py-3 hover:border-legal-navy transition-all duration-500 hover:text-legal-navy">Explore Full Case Register</Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="py-24 md:py-32 bg-white overflow-hidden relative">
        <div className="section-container relative z-10">
           <div className="text-center mb-24 md:mb-32">
              <div className="text-[11px] font-bold text-legal-navy uppercase tracking-[0.4em] mb-4">Strategic Merit</div>
              <h2 className="text-4xl md:text-7xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-tighter italic leading-none">The <span className="text-legal-navy underline decoration-legal-navy/10 italic">Advantage</span></h2>
              <p className="text-lg md:text-xl text-legal-gray-500 max-w-2xl mx-auto italic font-light">Why global general counsels trust LegalEdge Associates with their most critical objectives.</p>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-20">
              {[
                { icon: <Award className="h-10 w-10" />, title: 'Precedent Setting', desc: 'Proven record of establishing legal landmarks in premier high courts.' },
                { icon: <Users className="h-10 w-10" />, title: 'Bespoke Teams', desc: 'Surgical focus with 24/7 access to dedicated senior partners.' },
                { icon: <TrendingUp className="h-10 w-10" />, title: 'Business Foresight', desc: 'Moving beyond risks to identify strategic opportunities in litigation.' },
                { icon: <Shield className="h-10 w-10" />, title: 'Ironclad Privacy', desc: 'PGP encrypted communications and diplomatic-level confidentiality.' },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center group">
                   <div className="mb-10 p-8 bg-legal-gray-50 text-legal-navy border border-legal-gray-100 group-hover:bg-legal-navy group-hover:text-white transition-all duration-700 transform group-hover:scale-[1.1] shadow-sm">
                      {item.icon}
                   </div>
                   <h3 className="text-2xl font-bold font-serif mb-6 uppercase tracking-tight italic text-legal-gray-800">{item.title}</h3>
                   <div className="h-0.5 w-10 bg-legal-navy mb-6 group-hover:w-20 transition-all duration-500 mx-auto opacity-30"></div>
                   <p className="text-legal-gray-500 font-sans leading-relaxed text-sm md:text-base font-light italic">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
