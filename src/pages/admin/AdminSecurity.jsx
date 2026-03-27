import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Lock, Activity, AlertCircle, RefreshCw, Database, Terminal, FileText, ChevronRight, ArrowRight, Shield, CheckCircle2, Search } from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area
} from 'recharts';

const AdminSecurity = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const securityData = [
    { name: '01:00', threats: 10, blocks: 15 },
    { name: '02:00', threats: 15, blocks: 20 },
    { name: '03:00', threats: 8, blocks: 12 },
    { name: '04:00', threats: 20, blocks: 25 },
    { name: '05:00', threats: 12, blocks: 18 },
    { name: '06:00', threats: 30, blocks: 35 },
  ];

  const logs = [
    { time: '14:22:15', event: 'LOGIN_ATTEMPT_SUCCESS', user: 'admin_sigma_9', ip: '192.168.1.1', status: 'SECURE' },
    { time: '13:45:02', event: 'ENCRYPTION_KEY_ROTATED', user: 'SYSTEM', ip: 'N/A', status: 'SECURE' },
    { time: '12:12:44', event: 'SQL_INJECTION_BLOCKED', user: 'ANONYMOUS', ip: '213.44.11.2', status: 'CRITICAL' },
    { time: '11:55:20', event: 'PASSWORD_RESET_PROTOCOL', user: 'j.sterling', ip: '10.0.44.12', status: 'PENDING' },
    { time: '10:30:05', event: 'DDoS_MITIGATION_ACTIVE', user: 'SYSTEM', ip: 'GLOBAL', status: 'SECURE' },
  ];

  const filteredLogs = logs.filter(log => 
    log.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.ip.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      setTimeout(() => setScanComplete(false), 3000);
    }, 4000);
  };

  const rotateKeys = () => {
    if (confirm('ENCRYPTION PROTOCOL: Are you sure you want to rotate global RSA-4096 keys? All active sessions will require re-handshake.')) {
      alert('KEY ROTATION SUCCESSFUL: New global identity established.');
    }
  };

  return (
    <div className="space-y-12 font-sans text-legal-gray-800 pb-20 overflow-hidden">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h1 className="text-4xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Security Command Node</h1>
          <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 font-sans italic">
             <ShieldCheck className="h-4 w-4 mr-2 text-green-500" /> RSA-4096-AES-256 Protocol Activated | Node Sigma-9
          </div>
        </div>
        <button 
           onClick={rotateKeys}
           className="flex items-center space-x-3 bg-red-600/10 text-red-500 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] border border-red-500/20 hover:bg-red-500 hover:text-white shadow-2xl transition-all duration-700 rounded-sm"
        >
           <RefreshCw className="h-4 w-4" />
           <span>Rotate Global Keys</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 bg-legal-gray-900 p-12 rounded-sm shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-16 opacity-5 rotate-12 transition-transform duration-1000 group-hover:scale-110">
               <Shield className="h-64 w-64 text-white" />
            </div>
            <div className="flex justify-between items-center mb-12 relative z-10">
               <div>
                  <h3 className="text-2xl font-serif font-bold text-white uppercase tracking-tighter mb-1 italic">Threat Mitigation</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-500">Real-time intrusion prevention ledger</p>
               </div>
               <div className="flex space-x-3">
                  <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center">
                     <span className="h-1.5 w-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span> SYSTEM HEALTH: OPTIMAL
                  </div>
               </div>
            </div>

            <div className="h-[300px] w-full mt-10 relative z-10">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={securityData}>
                    <defs>
                      <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorBlocks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1F4788" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#1F4788" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#4B5563', fontWeight: 'bold' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#4B5563', fontWeight: 'bold' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} />
                    <Area type="monotone" dataKey="threats" stroke="#EF4444" fillOpacity={1} fill="url(#colorThreats)" />
                    <Area type="monotone" dataKey="blocks" stroke="#1F4788" fillOpacity={1} fill="url(#colorBlocks)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-12 lg:p-12 rounded-sm shadow-2xl border border-legal-gray-100 flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence>
               {isScanning && (
                 <motion.div 
                    initial={{ y: "-100%" }} animate={{ y: "100%" }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-legal-navy/5 z-0 pointer-events-none border-t-2 border-legal-navy/20"
                 ></motion.div>
               )}
            </AnimatePresence>

            <div className="flex items-center justify-between mb-10 pb-6 border-b border-legal-gray-50 relative z-10">
               <h3 className="text-xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter italic">Vulnerability Audit</h3>
               <Activity className={`h-5 w-5 ${isScanning ? 'text-legal-navy animate-spin' : 'text-legal-navy'}`} />
            </div>
            
            <div className="space-y-8 relative z-10">
               {[
                 { label: 'Network Integrity', val: isScanning ? 'SCANNIG...' : '99.9%', color: 'text-green-500' },
                 { label: 'Key Strength', val: 'AES-256', color: 'text-legal-navy' },
                 { label: 'Active Sessions', val: '004', color: 'text-legal-navy' },
                 { label: 'Blocked Breaches', val: '12,482', color: 'text-red-500' },
               ].map((item, i) => (
                 <div key={i} className="flex justify-between items-center group cursor-pointer hover:translate-x-2 transition-transform">
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 group-hover:text-legal-navy transition-colors">{item.label}</div>
                    <div className={`text-xl font-serif font-bold ${item.color} italic`}>{item.val}</div>
                 </div>
               ))}
            </div>

            <button 
               onClick={startScan}
               disabled={isScanning}
               className={`w-full mt-10 py-5 ${isScanning ? 'bg-legal-navy text-white' : 'bg-legal-gray-100 text-legal-gray-600'} text-[10px] font-bold uppercase tracking-[0.41em] border border-legal-gray-100 hover:border-legal-navy hover:text-legal-navy hover:bg-white shadow-xl transform transition-all duration-700 btn-primary flex items-center justify-center space-x-3 relative z-10`}
            >
               {isScanning ? <RefreshCw className="h-4 w-4 animate-spin" /> : scanComplete ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <ShieldCheck className="h-4 w-4" />}
               <span>{isScanning ? 'Running Deep Scan...' : scanComplete ? 'Scan Complete' : 'Initiate Deep Scan'}</span>
            </button>
         </div>
      </div>

      <div className="bg-white p-12 rounded-sm shadow-2xl border border-legal-gray-100 mt-10">
         <div className="flex flex-col md:flex-row items-center justify-between mb-12 pb-8 border-b border-legal-gray-50 space-y-8 md:space-y-0">
            <div className="flex items-center space-x-6">
               <div className="p-4 bg-black text-white shadow-2xl transform transition-transform group-hover:rotate-12 duration-500"><Terminal className="h-6 w-6" /></div>
               <div>
                  <h3 className="text-2xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter italic leading-none mb-2">Internal Access Ledger</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans italic">Archived connection protocol metadata</p>
               </div>
            </div>
            <div className="flex space-x-4 w-full md:w-auto">
               <div className="relative flex-grow group">
                  <Search className="h-4 w-4 absolute left-4 top-1/2 transform -translate-y-1/2 text-legal-gray-300 group-focus-within:text-legal-navy" />
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search logs..." 
                    className="w-full bg-legal-gray-50 border-none p-4 pl-12 focus:outline-none text-[10px] font-bold uppercase tracking-widest italic rounded-sm border focus:border-legal-navy/20"
                  />
               </div>
               <button className="px-6 py-2.5 bg-legal-navy text-white text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all duration-500">Archive Export</button>
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left font-sans">
               <thead>
                  <tr className="text-[10px] font-bold uppercase tracking-[0.5em] text-legal-gray-300 border-b border-legal-gray-100 italic">
                     <th className="py-8 px-4 text-center">TIMESTAMP</th>
                     <th className="py-8 px-4">PROTOCOL EVENT</th>
                     <th className="py-8 px-4">PRINCIPAL ID</th>
                     <th className="py-8 px-4">REMOTE IP NODE</th>
                     <th className="py-8 px-4 text-center">STATUS</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-legal-gray-50 border-b border-legal-gray-50">
                  {filteredLogs.length > 0 ? filteredLogs.map((log, i) => (
                    <motion.tr 
                       key={i}
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       transition={{ delay: 0.1 + (i * 0.05) }} 
                       className="hover:bg-legal-gray-50/50 transition-colors group cursor-pointer"
                    >
                       <td className="py-8 px-4 text-center font-mono text-[11px] font-bold text-legal-gray-400 italic">{log.time}</td>
                       <td className="py-8 px-4">
                          <div className="text-[10px] font-bold uppercase tracking-widest text-legal-gray-800 decoration-legal-navy/20 group-hover:underline italic">{log.event}</div>
                       </td>
                       <td className="py-8 px-4">
                          <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-legal-gray-400 flex items-center">{log.user}</div>
                       </td>
                       <td className="py-8 px-4 text-xs font-mono font-bold text-legal-gray-400 tracking-wider">[{log.ip}]</td>
                       <td className="py-8 px-4 text-center">
                          <span className={`px-4 py-1.5 text-[8px] font-bold uppercase tracking-[0.3em] italic border ${log.status === 'CRITICAL' ? 'bg-red-600 text-white shadow-xl' : log.status === 'SECURE' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-legal-gray-800 text-legal-gray-300'}`}>
                             {log.status}
                          </span>
                       </td>
                    </motion.tr>
                  )) : (
                    <tr>
                      <td colSpan="5" className="py-20 text-center text-[10px] font-bold uppercase tracking-widest text-legal-gray-300">No protocol entries match high-level search parameters.</td>
                    </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default AdminSecurity;
