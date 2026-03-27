import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Settings, Lock, ShieldCheck, Database, Sliders, Globe, Bell, User, Clock, Shield, ArrowRight, RefreshCw, LogOut, CheckCircle2, AlertCircle, Activity } from 'lucide-react';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('Global Identity');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('READY');

  const sections = [
    { title: 'Global Identity', icon: <Globe className="h-5 w-5" />, desc: 'Configure firm branding, legal disclaimers, and international presence metadata.' },
    { title: 'Authentication Control', icon: <Lock className="h-5 w-5" />, desc: 'Multi-factor settings, session timeout thresholds, and cryptographic key rotation cycles.' },
    { title: 'Intake Protocols', icon: <Database className="h-5 w-5" />, desc: 'Modify lead generation schemas, form validation rules, and automated case routing.' },
    { title: 'Access Management', icon: <User className="h-5 w-5" />, desc: 'Register master intake principals, administrative roles, and secure session logs.' },
    { title: 'Strategic Notifications', icon: <Bell className="h-5 w-5" />, desc: 'Configure critical secure email alerts, PGP relay endpoints, and dashboard prompts.' },
  ];

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus('SYNCING...');
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus('VERIFIED');
      setTimeout(() => setSyncStatus('READY'), 3000);
    }, 2500);
  };

  const handleKillSwitch = () => {
    if (confirm('CRITICAL ACTION: This will terminate ALL global sessions and encrypt the master file register immediately. Proceed?')) {
      alert('GLOBAL DISCONNECT INITIATED: Terminating Node Sigma-9...');
    }
  };

  return (
    <div className="space-y-12 font-sans text-legal-gray-800 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 px-4 space-y-8 md:space-y-0">
        <div>
          <h1 className="text-4xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter mb-2 italic">Internal Command Settings</h1>
          <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-legal-gray-400 font-sans italic">
             <Sliders className="h-4 w-4 mr-2 text-legal-navy" /> Node System Configuration | Archive Access Root
          </div>
        </div>
        <button 
           onClick={handleSync}
           disabled={isSyncing}
           className={`flex items-center space-x-3 px-8 py-5 text-xs font-bold uppercase tracking-[0.21em] shadow-2xl transition-all duration-700 btn-primary ${syncStatus === 'VERIFIED' ? 'bg-green-600' : 'bg-legal-navy'} text-white`}
        >
           {isSyncing ? <RefreshCw className="h-4 w-4 animate-spin" /> : syncStatus === 'VERIFIED' ? <CheckCircle2 className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
           <span>{syncStatus === 'SYNCING...' ? 'Syncing Schema...' : syncStatus === 'VERIFIED' ? 'Sync Verified' : 'Commit Global Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
         <div className="lg:col-span-8 space-y-8">
            {sections.map((sec, i) => (
              <motion.div 
                 key={i}
                 onClick={() => setActiveTab(sec.title)}
                 initial={{ opacity: 0, x: -10 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className={`bg-white p-10 rounded-sm shadow-2xl border transition-all hover:translate-x-2 flex items-start justify-between group cursor-pointer ${activeTab === sec.title ? 'border-legal-navy shadow-legal-navy/10' : 'border-legal-gray-100 hover:border-legal-navy/20'}`}
              >
                 <div className="flex items-start space-x-8">
                    <div className={`p-5 shadow-xl transition-all transform group-hover:scale-110 border ${activeTab === sec.title ? 'bg-legal-navy text-white border-legal-navy' : 'bg-legal-gray-50 text-legal-navy border-legal-gray-100'}`}>{sec.icon}</div>
                    <div>
                       <h3 className="text-xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter mb-2 italic group-hover:underline">{sec.title}</h3>
                       <p className="text-xs font-bold uppercase tracking-widest text-legal-gray-400 leading-relaxed max-w-lg mb-6">{sec.desc}</p>
                       <div className="flex space-x-6">
                          <button className="text-[9px] font-bold uppercase tracking-[0.4em] text-legal-navy border-b border-legal-navy/20 pb-1 hover:border-legal-navy transition-all">Configure Section</button>
                          <button className="text-[9px] font-bold uppercase tracking-[0.4em] text-legal-gray-400 hover:text-legal-navy transition-all">Audit Logs</button>
                       </div>
                    </div>
                 </div>
                 <ArrowRight className={`h-5 w-5 transition-all ${activeTab === sec.title ? 'text-legal-navy transform translate-x-3' : 'text-legal-gray-100 group-hover:text-legal-navy'}`} />
              </motion.div>
            ))}
         </div>

         <div className="lg:col-span-4 space-y-10">
            <div className="bg-legal-gray-900 p-10 rounded-sm shadow-2xl relative overflow-hidden group border border-white/5">
               <div className="absolute top-0 right-0 p-12 opacity-5 rotate-45 transition-transform duration-1000 group-hover:scale-150 group-hover:rotate-90">
                  <RefreshCw className="h-64 w-64 text-white" />
               </div>
               <h3 className="text-2xl font-serif font-bold text-white uppercase tracking-tighter mb-8 italic relative z-10">System Status</h3>
               <div className="space-y-6 relative z-10">
                  {[
                    { label: 'Uptime Protocol', val: '99.98%', icon: <Clock className="h-3.5 w-3.5" /> },
                    { label: 'Latency Node Sigma', val: '04ms', icon: <Activity className="h-3.5 w-3.5" /> },
                    { label: 'Backup Sync Alpha', val: 'Active', icon: <Database className="h-3.5 w-3.5" /> },
                    { label: 'Security Handshake', val: 'RSA-4K', icon: <Shield className="h-3.5 w-3.5" /> },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center pb-4 border-b border-white/5 group/row cursor-default">
                       <span className="text-[10px] uppercase font-bold tracking-widest text-legal-gray-500 flex items-center group-hover/row:text-legal-navy transition-colors">{item.icon} <span className="ml-3">{item.label}</span></span>
                       <span className={`text-xs font-bold font-mono ${item.val === 'Active' ? 'text-green-500' : 'text-white'}`}>{item.val}</span>
                    </div>
                  ))}
               </div>
               <button 
                  onClick={() => alert('SYSTEM RE-HANDSHAKE: Refreshing all node connections...')}
                  className="w-full mt-12 py-5 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.5em] text-white hover:bg-white hover:text-black transition-all duration-700 flex items-center justify-center space-x-3 shadow-2xl"
               >
                  <RefreshCw className="h-4 w-4" /> <span>Hard System Reset</span>
               </button>
            </div>

            <div className="bg-white p-10 rounded-sm shadow-2xl border border-legal-gray-100 group cursor-pointer hover:border-red-500/20 transition-all">
               <div className="flex items-center space-x-4 mb-8 pb-4 border-b border-legal-gray-50">
                  <div className="p-3 bg-red-50 text-red-500 transition-all group-hover:rotate-12 duration-500"><AlertCircle className="h-5 w-5" /></div>
                  <h3 className="text-xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter italic">Emergency Actions</h3>
               </div>
               <p className="text-[10px] font-bold text-legal-gray-400 uppercase tracking-widest leading-relaxed mb-8">Force termination of all active sessions and encrypt global file registers immediately.</p>
               <button 
                  onClick={handleKillSwitch}
                  className="w-full py-5 bg-red-600 text-white text-[10px] font-bold uppercase tracking-[0.5em] shadow-xl hover:bg-black transition-all duration-500 flex items-center justify-center space-x-3 rounded-sm"
               >
                  <LogOut className="h-4 w-4" /> <span>Execute Kill Switch</span>
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminSettings;
