import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Database, 
  MessageSquare, 
  ShieldCheck, 
  TrendingUp, 
  ArrowUpRight, 
  Clock, 
  Lock, 
  FileText, 
  Activity,
  ArrowRight,
  RefreshCw,
  X,
  Download,
  AlertCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [reportModal, setReportModal] = useState(false);
  const [reportStep, setReportStep] = useState('idle'); // idle, generating, complete
  const [selectedMatter, setSelectedMatter] = useState(null);

  const stats = [
    { label: 'Active Cases', value: '42', change: '+12%', icon: <Database className="h-4 w-4" />, color: 'bg-legal-navy' },
    { label: 'Intake Inquiries', value: '158', change: '+24%', icon: <MessageSquare className="h-4 w-4" />, color: 'bg-legal-gray-800' },
    { label: 'Security Alerts', value: '00', change: '-100%', icon: <ShieldCheck className="h-4 w-4" />, color: 'bg-legal-navy' },
    { label: 'Client Satisfaction', value: '99.4%', change: '+0.2%', icon: <TrendingUp className="h-4 w-4" />, color: 'bg-legal-gray-800' },
  ];

  const data = [
    { name: 'Jan', cases: 30, inquiries: 120 },
    { name: 'Feb', cases: 35, inquiries: 140 },
    { name: 'Mar', cases: 42, inquiries: 158 },
  ];

  const recentCases = [
    { title: 'Global Pharma Mergers', client: 'Bayer AG', status: 'In Negotiation', value: '$2.4B', date: 'Mar 26, 2026', id: 'CASE-8821' },
    { title: 'AI Intellectual Property', client: 'OpenAI', status: 'Awaiting Filing', value: '$850M', date: 'Mar 25, 2026', id: 'CASE-1102' },
    { title: 'Strategic Sovereign Debt', client: 'Nation State Delta', status: 'Secured', value: '$12.5B', date: 'Mar 24, 2026', id: 'CASE-7744' },
    { title: 'Cross-Border Employment Dispute', client: 'General Electric', status: 'Settled', value: '$120M', date: 'Mar 23, 2026', id: 'CASE-0091' },
    { title: 'Global Compliance Audit', client: 'BlackRock Inc', status: 'Ongoing', value: '$45M', date: 'Mar 22, 2026', id: 'CASE-3312' },
  ];

  const inquiries = [
     { name: 'Marcus Thorne', firm: 'Vanguard Group', area: 'M&A', urgency: 'Critical', date: '14:22 UTC' },
     { name: 'Elena Vance', firm: 'Oxford University', area: 'IP Strategy', urgency: 'High', date: '11:45 UTC' },
     { name: ' Jonathan Sterling', firm: 'Yale Foundation', area: 'Litigation', urgency: 'Medium', date: '09:12 UTC' }
  ];

  const handleGenerateReport = () => {
    setReportModal(true);
    setReportStep('generating');
    setTimeout(() => {
      setReportStep('complete');
    }, 3000);
  };

  return (
    <div className="space-y-10 font-sans text-legal-gray-800 pb-20">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end space-y-6 md:space-y-0">
        <div>
          <h1 className="text-4xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Internal Command Ledger</h1>
          <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 font-sans italic">
             <Clock className="h-3 w-3 mr-2 text-legal-navy" /> {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} | Intake Server Sigma-9
          </div>
        </div>
        <button 
          onClick={handleGenerateReport} 
          className="btn-primary flex items-center space-x-3 px-8 py-4 text-[10px] tracking-[0.3em] uppercase bg-black text-white hover:bg-legal-navy transition-all shadow-2xl relative overflow-hidden group"
        >
           <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
           <Database className="h-4 w-4 relative z-10" />
           <span className="relative z-10">Generate Master Report</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-sm shadow-2xl border border-legal-gray-100 group hover:border-legal-navy/20 transition-all duration-500 relative overflow-hidden cursor-pointer"
          >
            <div className={`absolute top-0 right-0 w-1.5 h-0 group-hover:h-full transition-all duration-500 ${stat.color}`}></div>
            <div className="flex justify-between items-start mb-8">
              <div className={`p-4 ${stat.color} text-white shadow-xl transform transition-transform group-hover:scale-110 duration-500`}>
                {stat.icon}
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 mb-1">{stat.label}</div>
                <div className="text-3xl font-serif font-bold text-legal-gray-800">{stat.value}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-bold tracking-widest bg-legal-gray-50 p-2 rounded-sm">
              <span className={stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>{stat.change} <span className="text-legal-gray-300 font-normal">VS PREV</span></span>
              <ArrowUpRight className="h-4 w-4 text-legal-gray-200 group-hover:text-legal-navy transition-all" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Chart Area */}
        <div className="lg:col-span-8 bg-white p-10 rounded-sm shadow-2xl border border-legal-gray-100 flex flex-col">
           <div className="flex justify-between items-center mb-12">
              <div>
                <h3 className="text-2xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Strategic Trend Analysis</h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-400">Quarterly Global Intake Flow</p>
              </div>
              <div className="flex bg-legal-gray-50 p-1 rounded-sm border border-legal-gray-100">
                 <button className="px-6 py-2 text-[9px] font-bold uppercase tracking-widest text-legal-gray-400 hover:text-legal-navy transition-all">Month</button>
                 <button className="px-6 py-2 text-[9px] font-bold uppercase tracking-widest bg-legal-navy text-white shadow-lg shadow-legal-navy/20">Quarter</button>
              </div>
           </div>
           
           <div className="flex-grow h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1F4788" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1F4788" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.03)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 'bold', fill: '#9CA3AF' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 'bold', fill: '#9CA3AF' }} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '2px', color: '#fff', fontSize: '12px' }} 
                  />
                  <Area type="monotone" dataKey="cases" stroke="#1F4788" strokeWidth={4} fillOpacity={1} fill="url(#colorCases)" />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Confidential List */}
        <div className="lg:col-span-4 space-y-10">
           <div className="bg-legal-gray-900 p-10 rounded-sm shadow-2xl relative overflow-hidden group border border-white/5">
              <div className="absolute top-0 right-0 p-16 opacity-5 rotate-12 transition-transform duration-1000 group-hover:scale-150">
                 <Lock className="h-64 w-64 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white uppercase tracking-wider mb-8 relative z-10 italic">Confidential Intakes</h3>
              <div className="space-y-6 relative z-10">
                 {inquiries.map((inc, i) => (
                   <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 group/item cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white uppercase tracking-widest group-hover/item:text-legal-navy transition-colors">{inc.name}</div>
                        <div className="text-[9px] text-legal-gray-500 font-bold uppercase tracking-widest">{inc.firm} | {inc.area}</div>
                      </div>
                      <div className={`text-[9px] font-bold uppercase tracking-[0.2em] px-2 py-1 ${inc.urgency === 'Critical' ? 'bg-red-500 text-white' : 'bg-legal-navy text-white'}`}>
                        {inc.urgency}
                      </div>
                   </div>
                 ))}
              </div>
              <button 
                onClick={() => navigate('/admin/cases')}
                className="w-full mt-10 py-5 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.5em] text-white hover:bg-legal-navy hover:border-legal-navy transition-all duration-700 shadow-2xl"
              >
                 Access Master Register
              </button>
           </div>

           <div className="bg-white p-10 rounded-sm shadow-2xl border border-legal-gray-100 group">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-legal-gray-100">
                 <h3 className="text-xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter italic">Security Shield</h3>
                 <ShieldCheck className="h-5 w-5 text-green-500" />
              </div>
              <div className="space-y-6">
                 <div className="flex items-start">
                    <div className="p-4 bg-legal-gray-50 text-legal-navy mr-4 shadow-xl group-hover:rotate-12 transition-transform duration-500"><Activity className="h-5 w-5" /></div>
                    <div>
                       <div className="text-[10px] font-bold text-legal-gray-800 uppercase tracking-widest">Global PGP Handshake</div>
                       <div className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Active & Verified</div>
                    </div>
                 </div>
                 <div className="flex items-center justify-between p-4 bg-legal-gray-50 border border-legal-gray-100">
                    <div className="text-[10px] font-bold text-legal-gray-400 uppercase tracking-widest italic">Blocked Threats</div>
                    <div className="text-xl font-serif font-bold text-legal-navy">12,482</div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white p-12 rounded-sm shadow-2xl border border-legal-gray-100">
         <div className="flex justify-between items-center mb-12 pb-8 border-b border-legal-gray-100">
            <div>
               <h3 className="text-3xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Active Cases Ledger</h3>
               <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400">Strategic Internal Transaction Registry</p>
            </div>
            <div className="flex items-center space-x-8">
               <div className="text-[10px] font-bold text-legal-navy uppercase tracking-[0.2em] italic border-l-2 border-legal-navy pl-4">Net Pool Value: $16.4B</div>
               <button className="flex items-center space-x-3 bg-legal-gray-50 text-legal-gray-600 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.4em] border border-legal-gray-100 hover:border-legal-navy hover:text-legal-navy transition-all duration-500 shadow-xl">
                  <Database className="h-4 w-4" />
                  <span>Sync Firestore Ledger</span>
               </button>
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left font-sans">
               <thead>
                  <tr className="text-[10px] font-bold uppercase tracking-[0.5em] text-legal-navy border-b border-legal-gray-100 italic">
                     <th className="py-8 px-6">Confidential ID</th>
                     <th className="py-8 px-6">Matter Identification</th>
                     <th className="py-8 px-6">Strategic Principal</th>
                     <th className="py-8 px-6">Ledger Status</th>
                     <th className="py-8 px-6 text-right">Matter Valuation</th>
                     <th className="py-8 px-6"></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-legal-gray-50">
                  {recentCases.map((rc, idx) => (
                    <motion.tr 
                      key={idx} 
                      onClick={() => setSelectedMatter(rc)}
                      className="hover:bg-legal-gray-50 transition-all group cursor-pointer"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 + (idx * 0.05) }}
                    >
                       <td className="py-8 px-6 font-mono text-[11px] font-bold text-legal-gray-400 group-hover:text-legal-navy">{rc.id}</td>
                       <td className="py-8 px-6">
                           <div className="text-xs font-bold text-legal-gray-800 uppercase tracking-tighter decoration-legal-navy/10 group-hover:underline">{rc.title}</div>
                       </td>
                       <td className="py-8 px-6">
                          <div className="text-[10px] font-bold uppercase tracking-widest text-legal-gray-500">{rc.client}</div>
                       </td>
                       <td className="py-8 px-6">
                          <span className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest italic shadow-lg ${rc.status === 'Secured' || rc.status === 'Settled' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-legal-navy text-white border border-legal-navy'}`}>
                             {rc.status}
                          </span>
                       </td>
                       <td className="py-8 px-6 text-right">
                          <div className="text-sm font-serif font-bold text-legal-gray-900 tracking-wider italic">{rc.value}</div>
                       </td>
                       <td className="py-8 px-6 text-right">
                          <button className="p-3 bg-legal-gray-50 text-legal-gray-300 hover:text-white hover:bg-black transition-all shadow-xl group-hover:scale-125 rounded-sm">
                             <ArrowRight className="h-5 w-5" />
                          </button>
                       </td>
                    </motion.tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* MASTER REPORT MODAL */}
      <AnimatePresence>
        {reportModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setReportModal(false)}
               className="absolute inset-0 bg-legal-gray-900/60 backdrop-blur-2xl"
            ></motion.div>
            
            <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 30 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 30 }}
               className="relative bg-white w-full max-w-xl shadow-2xl rounded-sm overflow-hidden border border-legal-gray-100 p-12 text-center"
            >
               <button onClick={() => setReportModal(false)} className="absolute top-6 right-6 text-legal-gray-300 hover:text-legal-navy transition-colors">
                  <X className="h-6 w-6" />
               </button>

               {reportStep === 'generating' ? (
                 <div className="space-y-10 py-10">
                    <div className="relative h-24 w-24 mx-auto">
                       <RefreshCw className="h-full w-full text-legal-navy animate-spin opacity-20" />
                       <ShieldCheck className="h-10 w-10 text-legal-navy absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div>
                       <h3 className="text-2xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-4 italic">Aggregating Global Assets</h3>
                       <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-400">Securing data tunnels & verifying PGP hashes...</p>
                    </div>
                    <div className="w-full bg-legal-gray-50 h-1.5 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ width: "0%" }} animate={{ width: "100%" }}
                          transition={{ duration: 2.8, ease: "easeInOut" }}
                          className="h-full bg-legal-navy"
                       ></motion.div>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-10 py-10">
                    <div className="h-20 w-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-xl">
                       <ShieldCheck className="h-10 w-10" />
                    </div>
                    <div>
                       <h3 className="text-3xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-4 italic">Report Finalized</h3>
                       <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-400">Master Strategic Ledger [MAR_2026.SEC]</p>
                    </div>
                    <button className="w-full btn-primary py-5 bg-black flex items-center justify-center space-x-3 group relative overflow-hidden shadow-2xl">
                       <Download className="h-5 w-5" />
                       <span className="text-[10px] uppercase font-bold tracking-[0.41em]">Download Secure PDF</span>
                    </button>
                 </div>
               )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MATTER DETAILS MODAL */}
      <AnimatePresence>
        {selectedMatter && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setSelectedMatter(null)}
               className="absolute inset-0 bg-legal-gray-900/40 backdrop-blur-xl"
            ></motion.div>
            
            <motion.div 
               initial={{ scale: 0.9, opacity: 0, x: 100 }}
               animate={{ scale: 1, opacity: 1, x: 0 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="relative bg-white w-full max-w-2xl shadow-2xl rounded-sm overflow-hidden border border-legal-gray-200 p-12 lg:p-16 h-auto max-h-[90vh] overflow-y-auto"
            >
               <button onClick={() => setSelectedMatter(null)} className="absolute top-8 right-8 text-legal-gray-300 hover:text-legal-navy transition-colors">
                  <X className="h-6 w-6" />
               </button>

               <div className="space-y-10">
                  <div className="flex items-center space-x-4">
                     <div className="px-3 py-1 bg-legal-navy text-white text-[9px] font-bold uppercase tracking-widest italic">{selectedMatter.id}</div>
                     <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-300">Confidential Dossier</div>
                  </div>

                  <h2 className="text-4xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter italic leading-tight">{selectedMatter.title}</h2>
                  
                  <div className="grid grid-cols-2 gap-10 py-10 border-y border-legal-gray-50">
                     <div>
                        <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 mb-2">Strategic Principal</div>
                        <div className="text-lg font-serif font-bold text-legal-gray-800 italic">{selectedMatter.client}</div>
                     </div>
                     <div>
                        <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 mb-2">Matter Valuation</div>
                        <div className="text-lg font-serif font-bold text-legal-navy italic tracking-widest">{selectedMatter.value}</div>
                     </div>
                  </div>

                  <div className="space-y-6">
                     <div className="flex items-center space-x-4">
                        <ShieldCheck className="h-5 w-5 text-green-500" />
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-legal-gray-900">Case Intel & Disposition</h4>
                     </div>
                     <p className="text-sm text-legal-gray-600 leading-relaxed font-light italic">
                        Matter currently flagged as <span className="font-bold text-legal-navy">{selectedMatter.status}</span>. Our strategic intervention focuses on mitigating jurisdictional risks and leveraging precedent-setting defenses to protect the principal's global assets.
                     </p>
                  </div>

                  <div className="bg-legal-gray-900 p-8 rounded-sm text-white space-y-4">
                     <div className="flex items-center space-x-3 text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-500 mb-2">
                        <Activity className="h-4 w-4" /> Live System Logs
                     </div>
                     <div className="font-mono text-[9px] space-y-2 opacity-60">
                        <div className="flex justify-between"><span>[MAR_27_2026]</span> <span>HASH_VERIFIED: SUCCESS</span></div>
                        <div className="flex justify-between"><span>[RSA_4096]</span> <span>ENCRYPTION: ACTIVE</span></div>
                        <div className="flex justify-between"><span>[ACCESS_LVL]</span> <span>LEVEL_MASTER_ROOT</span></div>
                     </div>
                  </div>

                  <div className="flex space-x-4">
                     <button className="flex-grow btn-primary py-4 bg-legal-navy text-white text-[10px] font-bold uppercase tracking-widest shadow-xl">Update Ledger</button>
                     <button className="px-8 py-4 bg-legal-gray-50 text-legal-gray-400 text-[10px] font-bold uppercase tracking-widest border border-legal-gray-100 hover:text-legal-navy hover:border-legal-navy transition-all">Archive</button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
