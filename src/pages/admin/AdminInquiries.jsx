import React, { useState, useMemo } from 'react';
import { motion } from "framer-motion";
import { MessageSquare, ArrowRight, Clock, Shield, Search, Filter, Mail, Phone, ExternalLink, ShieldCheck, Activity } from 'lucide-react';

const AdminInquiries = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const inquiries = [
    { name: 'Marcus Thorne', firm: 'Vanguard Group', area: 'M&A', urgency: 'Critical', date: '14:22 UTC', email: 'm.thorne@vanguard.com', status: 'UNREAD' },
    { name: 'Elena Vance', firm: 'Oxford University', area: 'IP Strategy', urgency: 'High', date: '11:45 UTC', email: 'e.vance@ox.ac.uk', status: 'PROCESSING' },
    { name: 'Jonathan Sterling', firm: 'Yale Foundation', area: 'Litigation', urgency: 'Medium', date: '09:12 UTC', email: 'j.sterling@yale.edu', status: 'READ' },
    { name: 'Isabella Moretti', firm: 'Ferrari S.p.A.', area: 'Compliance', urgency: 'High', date: 'Yesterday', email: 'i.moretti@ferrari.it', status: 'READ' },
    { name: 'David Park', firm: 'Samsung Global', area: 'Corporate', urgency: 'Low', date: '2 days ago', email: 'd.park@samsung.com', status: 'READ' },
  ];

  const filteredInquiries = useMemo(() => {
    return inquiries.filter(inc => 
      inc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.firm.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, inquiries]);

  return (
    <div className="space-y-10 font-sans text-legal-gray-800 pb-20">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Secure Intake Ledger</h1>
          <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 font-sans italic">
             <MessageSquare className="h-3 w-3 mr-2 text-legal-navy" /> Confidential Communication Inbox | Node Sigma-9
          </div>
        </div>
        <div className="flex space-x-6 h-fit pt-10 border-t border-legal-gray-100 w-full lg:w-auto mt-10">
           <div className="text-right">
              <div className="text-[10px] font-bold text-legal-navy uppercase tracking-[0.3em]">Total Active Dossiers</div>
              <div className="text-3xl font-serif font-bold text-legal-gray-900">1,248</div>
           </div>
           <div className="text-right pl-10 border-l border-legal-gray-100 font-sans tracking-wide font-bold italic text-green-500 text-[10px] flex items-center">
              <ShieldCheck className="h-4 w-4 mr-2" /> PGP VERIFIED
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-10">
         <div className="bg-white p-12 rounded-sm shadow-2xl border border-legal-gray-100 relative min-h-[600px]">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-8 md:space-y-0">
               <div className="relative flex-grow max-w-lg group w-full md:w-auto">
                  <Search className="h-4 w-4 absolute left-4 top-1/2 transform -translate-y-1/2 text-legal-gray-300 group-focus-within:text-legal-navy transition-colors font-sans italic" />
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search master inquiries (e.g. Vance, Thorne)..." 
                    className="w-full bg-legal-gray-50 border-none p-4 pl-12 focus:outline-none transition-all placeholder:text-legal-gray-200 text-xs font-bold tracking-widest rounded-sm uppercase italic"
                  />
               </div>
               <div className="flex space-x-4 w-full md:w-auto">
                  {['All', 'Critical', 'Unread'].map(f => (
                    <button key={f} className={`px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm transition-all duration-300 border ${f === 'All' ? 'bg-legal-navy text-white shadow-xl' : 'bg-legal-gray-50 text-legal-gray-400 border-legal-gray-100 hover:border-legal-navy/20'}`}>
                       {f}
                    </button>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
               {filteredInquiries.length > 0 ? filteredInquiries.map((inc, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-legal-gray-50 p-8 flex flex-col md:flex-row justify-between items-start md:items-center hover:bg-white transition-all transform hover:shadow-2xl border border-transparent hover:border-legal-gray-100 cursor-pointer relative overflow-hidden"
                 >
                    <div className={`absolute top-0 left-0 w-1.5 h-full transition-all duration-500 ${inc.status === 'UNREAD' ? 'bg-red-500 opacity-100' : 'bg-legal-navy opacity-20 group-hover:opacity-100'}`}></div>
                    
                    <div className="flex items-center space-x-8 mb-8 md:mb-0">
                       <div className={`p-4 ${inc.status === 'UNREAD' ? 'bg-red-50 text-red-500 border-red-100' : 'bg-legal-navy/5 text-legal-navy border-legal-navy/5'} border-2 bg-white group-hover:scale-110 transition-transform shadow-xl`}>
                          <Mail className="h-5 w-5" />
                       </div>
                       <div>
                          <div className="flex items-center space-x-4 mb-2">
                             <h3 className="text-xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter decoration-legal-navy/10 group-hover:underline italic leading-none">{inc.name}</h3>
                             <span className={`px-2 py-0.5 text-[8px] font-bold tracking-[0.2em] border ${inc.urgency === 'Critical' ? 'text-red-600 border-red-200 bg-red-50 font-sans' : 'text-legal-navy border-legal-navy/20 bg-legal-navy/5 font-sans'}`}>{inc.urgency}</span>
                          </div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-legal-gray-400 flex items-center italic">
                             <Shield className="h-3 w-3 mr-2 text-legal-navy" /> {inc.firm} | <span className="text-legal-navy ml-2">{inc.area}</span>
                          </div>
                       </div>
                    </div>

                    <div className="flex items-center space-x-12 w-full md:w-auto border-t border-legal-gray-100 md:border-t-0 pt-8 md:pt-0">
                       <div className="text-right hidden sm:block">
                          <div className="text-[11px] font-mono font-bold text-legal-gray-500 uppercase tracking-[0.3em] italic">{inc.date}</div>
                          <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-legal-gray-300 mt-2">{inc.email}</div>
                       </div>
                       <button className="p-4 bg-white text-legal-gray-300 hover:text-white hover:bg-legal-navy shadow-xl transform group-hover:scale-110 transition-all duration-500">
                          <ArrowRight className="h-6 w-6" />
                       </button>
                    </div>
                 </motion.div>
               )) : (
                 <div className="text-center py-40 border-2 border-dashed border-legal-gray-50 rounded-sm">
                    <Activity className="h-10 w-10 text-legal-gray-100 mx-auto mb-6" />
                    <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-300">No matching communications found in current archive.</div>
                 </div>
               )}
            </div>

            <div className="mt-16 pt-10 border-t border-legal-gray-100 flex justify-center">
               <button className="text-[10px] font-bold text-legal-navy uppercase tracking-[0.4em] border-b border-legal-navy pb-1 hover:border-transparent transition-all duration-500">Access Global Comm Archive</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminInquiries;
