import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, Clock, ArrowRight, Download, Activity, Key, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ClientDashboard = () => {
  const dossiers = [
    { title: 'Global Strategic Merger', file: 'GSM-2026-X.pdf', date: 'March 24, 2026', status: 'FINAL' },
    { title: 'Intellectual Property Portfolio', file: 'IPP-Archive.zip', date: 'March 22, 2026', status: 'FINAL' },
    { title: 'Corporate Compliance Register', file: 'CCR-Audit.pdf', date: 'March 15, 2026', status: 'ARCHIVED' }
  ];

  return (
    <div className="bg-legal-gray-50 min-h-screen font-sans">
      <Navbar />
      
      <main className="pt-32 pb-40 px-6">
        <div className="section-container max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            <div>
              <div className="flex items-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-6 animate-pulse">
                <Shield className="h-4 w-4 mr-3" />
                SECURE CLIENT DOSSIER ACTIVE
              </div>
              <h1 className="text-4xl md:text-7xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter italic">Strategic <span className="text-legal-navy underline decoration-legal-navy/10 italic">Portfolio</span></h1>
              <p className="text-lg text-legal-gray-400 font-sans max-w-2xl mt-8 italic font-light border-l-2 border-legal-navy/30 pl-8">
                 Welcome back. Your active transactions and strategic archives are listed below under full end-to-end encryption.
              </p>
            </div>
            <div className="bg-legal-gray-900 text-white p-8 rounded-sm shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-5 rotate-12 group-hover:scale-125 transition-transform duration-1000">
                  <Lock className="h-32 w-32" />
               </div>
               <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-500 mb-2">LAST HANDSHAKE</div>
               <div className="text-2xl font-serif font-bold italic text-white tracking-widest">{new Date().toLocaleDateString()}</div>
               <div className="flex items-center mt-6 text-[9px] font-bold uppercase tracking-[0.3em] text-green-500">
                  <CheckCircle2 className="h-3.5 w-3.5 mr-2" />
                  AUTHENTICATED_SESSION_SIGMA
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
             <div className="lg:col-span-8 space-y-8">
                <div className="bg-white p-12 shadow-2xl border border-legal-gray-100 rounded-sm">
                   <h3 className="text-2xl font-serif font-bold text-legal-gray-800 mb-10 pb-6 border-b border-legal-gray-50 uppercase tracking-widest italic">Encrypted Files</h3>
                   <div className="space-y-6">
                      {dossiers.map((d, i) => (
                        <motion.div 
                           key={i}
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           transition={{ delay: i * 0.1 }}
                           className="group flex flex-col md:flex-row justify-between items-start md:items-center p-8 bg-legal-gray-50 hover:bg-white transition-all transform hover:shadow-2xl border border-transparent hover:border-legal-gray-100 cursor-pointer overflow-hidden relative"
                        >
                           <div className={`absolute left-0 top-0 h-full w-1.5 transition-all duration-700 ${d.status === 'FINAL' ? 'bg-legal-navy' : 'bg-legal-gray-300'}`}></div>
                           <div className="flex items-center space-x-8 mb-6 md:mb-0">
                              <div className="p-4 bg-white text-legal-navy border-2 border-legal-gray-50 shadow-xl group-hover:scale-110 group-hover:bg-legal-navy group-hover:text-white transition-all duration-500">
                                 <FileText className="h-6 w-6" />
                              </div>
                              <div>
                                 <h4 className="text-xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter italic leading-none mb-2 decoration-legal-navy/10 group-hover:underline">{d.title}</h4>
                                 <div className="flex items-center space-x-6 text-[10px] uppercase font-bold tracking-[0.2em] text-legal-gray-400 italic">
                                    <span>{d.date}</span>
                                    <span>{d.file}</span>
                                 </div>
                              </div>
                           </div>
                           <div className="flex items-center space-x-8 w-full md:w-auto">
                              <span className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.3em] border ${d.status === 'FINAL' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-legal-gray-100 text-legal-gray-400 border-legal-gray-200'}`}>
                                 {d.status}
                              </span>
                              <button className="p-4 bg-white text-legal-gray-300 group-hover:bg-legal-navy group-hover:text-white transition-all shadow-xl group-hover:scale-110">
                                 <Download className="h-6 w-6" />
                              </button>
                           </div>
                        </motion.div>
                      ))}
                   </div>
                </div>

                <div className="bg-white p-12 shadow-2xl border border-legal-gray-100 rounded-sm">
                   <h3 className="text-2xl font-serif font-bold text-legal-gray-800 mb-10 pb-6 border-b border-legal-gray-50 uppercase tracking-widest italic leading-none">Intelligence Stream</h3>
                   <div className="space-y-10">
                      {[
                        { time: '14:22 UTC', msg: 'Audit of Global Strategic Merger finalized and dispatched to secure portal.' },
                        { time: 'Yesterday', msg: 'New briefing received regarding Intellectual Property Portfolio from Principal Partner.' },
                        { time: '2 Days ago', msg: 'Security compliance check verified successfully across all client dossiers.' }
                      ].map((update, i) => (
                        <div key={i} className="flex space-x-8 group">
                           <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-navy w-32 border-r border-legal-gray-100 italic pr-8 group-hover:text-legal-gray-900 transition-colors">{update.time}</div>
                           <div className="text-xs font-bold uppercase tracking-widest text-legal-gray-500 italic flex-grow leading-relaxed">{update.msg}</div>
                        </div>
                      ))}
                   </div>
                </div>
             </div>

             <div className="lg:col-span-4 space-y-10">
                <div className="bg-legal-gray-900 p-10 md:p-12 text-white shadow-2xl relative overflow-hidden group border border-white/5">
                   <h3 className="text-2xl font-serif font-bold mb-10 uppercase tracking-widest italic decoration-legal-navy/40 underline underline-offset-8">Dossier Health</h3>
                   <div className="space-y-8">
                      {[
                        { label: 'AUTHENTICATION', val: 'RSA-4096' },
                        { label: 'CHANNEL INTEGRITY', val: '99.9%' },
                        { label: 'ENCRYPTED ASSETS', val: '24' },
                        { label: 'SYNC_SESSION', val: 'ACTIVE' }
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center pb-6 border-b border-white/5 group/row">
                           <span className="text-[10px] font-bold uppercase tracking-widest text-legal-gray-500 group-hover/row:text-legal-navy transition-all italic">{item.label}</span>
                           <span className={`text-xs font-mono font-bold ${item.val === 'ACTIVE' ? 'text-green-500' : 'text-white'}`}>{item.val}</span>
                        </div>
                      ))}
                   </div>
                   <button className="w-full mt-12 py-5 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.5em] text-white hover:bg-white hover:text-black transition-all duration-700 flex items-center justify-center space-x-3 shadow-2xl group/btn">
                      <Key className="h-4 w-4 group-hover/btn:rotate-12 transition-transform" /> <span>Rotate Dossier Key</span>
                   </button>
                </div>

                <div className="bg-white p-10 md:p-12 shadow-2xl border border-legal-gray-100 rounded-sm">
                   <h3 className="text-xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-widest italic">Support Portal</h3>
                   <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 mb-10 leading-relaxed font-sans italic">Secure communication bridge to your strategic legal architects.</p>
                   <button className="btn-primary w-full py-5 text-[10px] tracking-[0.4em] font-bold flex items-center justify-center group shadow-xl">
                      Secure Relay <ArrowRight className="h-4 w-4 ml-4 group-hover:translate-x-2 transition-transform" />
                   </button>
                </div>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ClientDashboard;
