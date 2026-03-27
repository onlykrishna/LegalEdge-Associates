import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Database, FileText, Search, Filter, ArrowRight, Clock, ShieldCheck, Lock, X, Activity, Download, CheckCircle2, RefreshCw } from 'lucide-react';

const AdminCases = () => {
  const [selectedCase, setSelectedCase] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  
  const cases = [
    { id: 'LEA-2024-884-X', title: 'Global Pharma Mergers', client: 'Bayer AG', area: 'M&A', value: '$2.4B', status: 'Secured' },
    { id: 'LEA-2024-112-M', title: 'AI Intellectual Property', client: 'OpenAI', area: 'IP Strategy', value: '$850M', status: 'In Negotiation' },
    { id: 'LEA-2024-745-P', title: 'Strategic Sovereign Debt', client: 'Nation State Delta', area: 'Litigation', value: '$12.5B', status: 'Secured' },
    { id: 'LEA-2024-991-L', title: 'Cross-Border Employment Dispute', client: 'General Electric', area: 'Employment', value: '$120M', status: 'Settled' },
    { id: 'LEA-2024-552-A', title: 'Global Compliance Audit', client: 'BlackRock Inc', area: 'Compliance', value: '$45M', status: 'Ongoing' },
  ];

  const filteredCases = useMemo(() => {
    return cases.filter(c => 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert('PORTFOLIO ENCRYPTION COMPLETE: Master Dossier for ' + selectedCase.title + ' has been dispatched to secure node.');
    }, 2000);
  };

  return (
    <div className="space-y-10 font-sans text-legal-gray-800 pb-20">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Case Ledger Register</h1>
          <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 font-sans italic">
             <Database className="h-3 w-3 mr-2 text-legal-navy" /> Strategic Transaction Archive | Ledger Session Sigma-9
          </div>
        </div>
        <div className="flex space-x-4">
           <button className="flex items-center space-x-2 bg-white text-legal-gray-600 px-6 py-3 text-[10px] font-bold uppercase tracking-widest border border-legal-gray-200 hover:border-legal-navy hover:text-legal-navy shadow-sm transition-all duration-300">
              <Filter className="h-3.5 w-3.5" />
              <span>Filter Registry</span>
           </button>
           <button className="btn-primary flex items-center space-x-2 px-8 py-3 text-xs tracking-[0.2em] font-bold uppercase shadow-xl">
              <FileText className="h-4 w-4" />
              <span>New Entry</span>
           </button>
        </div>
      </div>

      <div className="bg-white p-10 rounded-sm shadow-2xl border border-legal-gray-100 relative overflow-hidden min-h-[600px]">
         <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-legal-navy transition-all duration-700 opacity-20"></div>
         
         <div className="flex items-center space-x-6 mb-10 pb-8 border-b border-legal-gray-50">
            <div className="relative flex-grow max-w-md group">
               <Search className="h-4 w-4 absolute left-4 top-1/2 transform -translate-y-1/2 text-legal-gray-300 group-focus-within:text-legal-navy transition-colors" />
               <input 
                 type="text" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 placeholder="Search registry archive (e.g. Global, Pharma)..." 
                 className="w-full bg-legal-gray-50 border-none p-4 pl-12 focus:outline-none transition-all placeholder:text-legal-gray-200 text-[10px] font-bold tracking-widest rounded-sm uppercase italic"
               />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-navy bg-legal-navy/5 px-4 py-2 border border-legal-navy/10 italic">
               Encryption Ledger: RSA-4096-AES-256
            </div>
         </div>

         <div className="overflow-x-auto">
            {filteredCases.length > 0 ? (
               <table className="w-full text-left font-sans">
                  <thead>
                     <tr className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-navy border-b-2 border-legal-gray-100 italic">
                        <th className="py-8 px-4">Protocol ID</th>
                        <th className="py-8 px-4">Matter Identification</th>
                        <th className="py-8 px-4">Strategic Principal</th>
                        <th className="py-8 px-4">Ledger Status</th>
                        <th className="py-8 px-4 text-right">Valuation</th>
                        <th className="py-8 px-4"></th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-legal-gray-50">
                     {filteredCases.map((c, idx) => (
                       <motion.tr 
                         key={idx} 
                         onClick={() => setSelectedCase(c)}
                         initial={{ opacity: 0, x: -10 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: idx * 0.05 }}
                         className="hover:bg-legal-gray-50/50 transition-colors group cursor-pointer"
                       >
                          <td className="py-8 px-4 font-mono text-[11px] font-bold text-legal-gray-400 group-hover:text-legal-navy transition-colors">{c.id}</td>
                          <td className="py-8 px-4">
                             <div className="text-xs font-bold text-legal-gray-800 uppercase tracking-tighter decoration-legal-navy/10 group-hover:underline">{c.title}</div>
                          </td>
                          <td className="py-8 px-4 text-[10px] font-bold uppercase tracking-widest text-legal-gray-500">{c.client}</td>
                          <td className="py-8 px-4">
                             <span className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest italic border ${
                               c.status === 'Secured' || c.status === 'Settled' 
                               ? 'bg-green-50 text-green-600 border-green-100' 
                               : 'bg-legal-navy text-white shadow-lg border-legal-navy'
                             }`}>
                                {c.status}
                             </span>
                          </td>
                          <td className="py-8 px-4 text-right font-serif font-bold text-legal-gray-900 italic tracking-wider">{c.value}</td>
                          <td className="py-8 px-4 text-right">
                             <button className="p-3 text-legal-gray-200 hover:text-legal-navy hover:scale-125 transition-all shadow-sm">
                                <ArrowRight className="h-4 w-4" />
                             </button>
                          </td>
                       </motion.tr>
                     ))}
                  </tbody>
               </table>
            ) : (
               <div className="text-center py-40 border-2 border-dashed border-legal-gray-50 rounded-sm">
                  <Activity className="h-10 w-10 text-legal-gray-100 mx-auto mb-6" />
                  <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-300">No matching strategic records found in current ledger session.</div>
               </div>
            )}
         </div>
      </div>

      {/* DETAIL MODAL */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => !isDownloading && setSelectedCase(null)}
               className="absolute inset-0 bg-legal-gray-900/60 backdrop-blur-xl"
            ></motion.div>
            
            <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 50 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 50 }}
               className="relative bg-white w-full max-w-2xl shadow-2xl rounded-sm overflow-hidden border border-legal-gray-200"
            >
               <div className="bg-legal-gray-900 p-12 text-white relative">
                  {!isDownloading && (
                    <button onClick={() => setSelectedCase(null)} className="absolute top-8 right-8 text-legal-gray-500 hover:text-white transition-colors">
                       <X className="h-6 w-6" />
                    </button>
                  )}
                  <div className="flex items-center space-x-4 mb-6">
                     <div className="px-3 py-1 bg-legal-navy text-white text-[9px] font-bold uppercase tracking-widest italic">{selectedCase.id}</div>
                     <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-500 italic">Dossier Locked</div>
                  </div>
                  <h2 className="text-4xl font-serif font-bold tracking-tighter leading-tight italic">{selectedCase.title}</h2>
               </div>
               
               <div className="p-12 space-y-10 bg-white">
                  <div className="grid grid-cols-2 gap-10 pb-10 border-b border-legal-gray-50">
                     <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 mb-2">Matter Principal</div>
                        <div className="text-xl font-serif font-bold text-legal-gray-900 italic">{selectedCase.client}</div>
                     </div>
                     <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 mb-2">Valuation</div>
                        <div className="text-xl font-serif font-bold text-legal-navy italic tracking-widest">{selectedCase.value}</div>
                     </div>
                  </div>

                  <div className="space-y-6">
                     <div className="flex items-center space-x-3">
                        <Activity className="h-5 w-5 text-legal-navy" />
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-legal-gray-900">Case Intel Ledger</h4>
                     </div>
                     <p className="text-sm text-legal-gray-600 leading-relaxed font-light italic border-l-2 border-legal-gray-100 pl-6">
                        Accessing secure files for {selectedCase.title}. matter status is currently set to <span className="text-legal-navy font-bold uppercase">{selectedCase.status}</span>. Our strategic principal is coordinating with the global elite to ensure a precedent-setting resolution in {selectedCase.area}.
                     </p>
                  </div>

                  <div className="flex space-x-4 pt-6">
                     <button 
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="flex-grow btn-primary py-5 bg-legal-navy text-white text-[10px] font-bold uppercase tracking-widest shadow-2xl relative overflow-hidden"
                     >
                        {isDownloading ? (
                           <div className="flex items-center justify-center space-x-2 animate-pulse">
                              <RefreshCw className="h-4 w-4 animate-spin" />
                              <span>Enrypting...</span>
                           </div>
                        ) : (
                           <div className="flex items-center justify-center space-x-2">
                              <Download className="h-4 w-4" />
                              <span>Download Portfolio</span>
                           </div>
                        )}
                     </button>
                     <button className="px-10 py-5 bg-legal-gray-50 text-legal-gray-400 text-[10px] font-bold uppercase tracking-widest border border-legal-gray-100 hover:text-legal-navy transition-all">Audit</button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminCases;
