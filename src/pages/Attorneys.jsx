import React from 'react';
import { motion } from 'framer-motion';
import attorney1 from '../assets/attorney1.png';
import attorney2 from '../assets/attorney2.png';
import { Share2, Mail, ArrowRight, ShieldCheck, Database, Award, Users } from 'lucide-react';

const Attorneys = () => {
  const attorneys = [
    { name: 'Jonathan Sterling', title: 'Managing Partner', edu: 'Yale Law', specialization: ['Strategic Litigation', 'Corporate Law'], img: attorney1 },
    { name: 'Elena Vance', title: 'Senior Counsel', edu: 'Oxford University', specialization: ['IP Strategy', 'M&A'], img: attorney2 },
    { name: 'Marcus Thorne', title: 'Associate Partner', edu: 'Harvard Law', specialization: ['Employment Law', 'Compliance'], img: attorney1 },
    { name: 'Isabella Moretti', title: 'Senior Associate', edu: 'Columbia University', specialization: ['International Arbitration'], img: attorney2 },
    { name: 'David Park', title: 'Managing Director', edu: 'Stanford Law', specialization: ['Global Finance', 'Restructuring'], img: attorney1 },
    { name: 'Sarah Jenkins', title: 'General Counsel', edu: 'Chicago Law', specialization: ['Regulatory Affairs'], img: attorney2 },
  ];

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="py-24 md:py-32 bg-legal-gray-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_70%)]"></div>
        <div className="absolute top-0 right-0 p-16 opacity-5 rotate-12">
           <Database className="h-64 w-64 text-white" />
        </div>
        
        <div className="section-container max-w-4xl mx-auto relative z-10 px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex items-center justify-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-8">
               <ShieldCheck className="h-4 w-4 mr-3" />
               The Strategic Ledger
            </div>
            <h1 className="text-4xl md:text-8xl font-serif font-bold mb-8 uppercase tracking-tighter italic">Pedigree & <span className="text-legal-navy underline decoration-legal-navy/20 italic font-serif">Precision</span></h1>
            <p className="text-lg md:text-2xl text-legal-gray-400 font-sans leading-relaxed font-light italic max-w-3xl mx-auto border-x mt-10 px-12 border-legal-navy/30">
               "Excellence redefined." Our collective expertise is built upon the academic pedigree of leading institutions and refined in high-stakes courtrooms.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="section-container px-6">
           <div className="text-center mb-24">
              <div className="text-[11px] font-bold text-legal-navy uppercase tracking-[0.4em] mb-4">Senior Principals</div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-tighter leading-none italic">The Legal <span className="text-legal-navy italic underline decoration-legal-navy/10">Council</span></h2>
              <div className="h-0.5 w-20 bg-legal-navy mx-auto opacity-20 group-hover:w-40 transition-all duration-700"></div>
           </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
            {attorneys.map((attorney, index) => (
              <motion.div 
                key={attorney.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-10 md:p-12 bg-legal-gray-50 border border-legal-gray-100 hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(31,71,136,0.1)] transition-all duration-700 hover:border-transparent flex flex-col items-center text-center cursor-pointer relative"
              >
                <div className="absolute top-0 right-0 w-2 h-0 group-hover:h-full bg-legal-navy transition-all duration-700 opacity-20"></div>
                
                <div className="mb-10 w-48 md:w-56 h-64 md:h-72 overflow-hidden shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-[1.05] border-8 border-white group-hover:rotate-1">
                  <img 
                    src={attorney.img} 
                    alt={attorney.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="text-[10px] uppercase tracking-[0.3em] text-legal-navy font-bold mb-4 bg-legal-navy/10 px-3 py-1">{attorney.title}</div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-legal-gray-900 mb-4 uppercase tracking-tighter italic group-hover:text-legal-navy transition-colors">{attorney.name}</h3>
                <div className="h-px w-10 bg-legal-gray-200 mb-6 group-hover:w-20 transition-all duration-500"></div>
                <p className="text-legal-gray-500 font-sans text-xs md:text-sm mb-10 max-w-xs font-light tracking-wide h-12 overflow-hidden italic leading-relaxed">{attorney.edu} | {attorney.specialization.join(', ')}</p>
                
                <div className="flex space-x-8 pt-4 border-t border-legal-gray-100 w-full justify-center group-hover:border-legal-navy/10 transition-colors">
                   <a href="#" className="p-3 text-legal-gray-400 hover:text-legal-navy hover:scale-125 transition-all"><Share2 className="h-5 w-5" /></a>
                   <a href="#" className="p-3 text-legal-gray-400 hover:text-legal-navy hover:scale-125 transition-all"><Mail className="h-5 w-5" /></a>
                   <button className="p-3 text-legal-gray-400 hover:text-legal-navy hover:scale-125 transition-all"><ArrowRight className="h-5 w-5" /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-legal-gray-900 text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
         <div className="section-container relative z-10 px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20">
               {[
                 { icon: <Award className="h-8 w-8" />, title: 'Precedential Mastery', desc: 'Advocacy that defines the standard in supreme jurisdictional courtrooms.' },
                 { icon: <Users className="h-8 w-8" />, title: 'Surgical Teams', desc: 'Bespoke counsel architecture designed for complex global challenges.' },
                 { icon: <ShieldCheck className="h-8 w-8" />, title: 'Ironclad Privacy', desc: 'Secure diplomatic protocols for every principal transaction.' }
               ].map((item, idx) => (
                 <div key={idx} className="flex flex-col items-center text-center group">
                    <div className="mb-8 p-6 bg-white/5 border border-white/10 text-legal-navy group-hover:bg-legal-navy group-hover:text-white transition-all duration-700 shadow-2xl">
                       {item.icon}
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-6 uppercase tracking-tighter italic">{item.title}</h3>
                    <p className="text-legal-gray-400 font-sans text-sm md:text-base font-light italic leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Attorneys;
