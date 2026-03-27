import React, { useState } from 'react';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck, ArrowRight, Shield, AlertCircle, Mail, Key } from 'lucide-react';
import logo from '../../assets/logo.png';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;
    const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS;

    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        localStorage.isAdmin = 'true';
        navigate('/admin');
      } else {
        setError('ACCESS DENIED: SECURE HANDSHAKE FAILED. INVALID CREDENTIALS.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-legal-gray-900 flex items-center justify-center font-sans p-6 overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_100%)]"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full bg-white shadow-2xl rounded-sm overflow-hidden relative z-10 p-12 lg:p-16 border-t-8 border-legal-navy"
      >
        <div className="text-center mb-12">
           <img src={logo} alt="Logo" className="h-14 w-auto mx-auto mb-10 mix-blend-multiply transition-transform" />
           <div className="flex items-center justify-center space-x-3 mb-4">
              <Shield className="h-4 w-4 text-legal-navy" />
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800 uppercase tracking-tighter italic leading-none">Command Center</h2>
           </div>
           <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-legal-gray-400 font-sans italic">Intake Protocol Session root</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
           <div className="space-y-6">
              <div className="relative group">
                <Mail className={`h-3.5 w-3.5 absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${email ? 'text-legal-navy' : 'text-legal-gray-300'}`} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="MASTER EMAIL" 
                  className={`w-full bg-legal-gray-50 border-b-2 p-5 pl-12 focus:outline-none transition-all placeholder:text-legal-gray-300 text-[10px] font-bold tracking-[0.4em] font-sans italic ${error ? 'border-red-500 bg-red-50/20' : 'border-legal-gray-100 focus:border-legal-navy'}`}
                  required
                />
              </div>
              <div className="relative group">
                <Key className={`h-3.5 w-3.5 absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${password ? 'text-legal-navy' : 'text-legal-gray-300'}`} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="SECURE PASSWORD" 
                  className={`w-full bg-legal-gray-50 border-b-2 p-5 pl-12 focus:outline-none transition-all placeholder:text-legal-gray-300 text-[10px] font-bold tracking-[0.4em] font-sans italic ${error ? 'border-red-500 bg-red-50/20' : 'border-legal-gray-100 focus:border-legal-navy'}`}
                  required
                />
              </div>
              {error && (
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[9px] font-bold text-red-500 uppercase tracking-[0.2em] flex items-center justify-center bg-red-50/50 py-4 rounded-sm border border-red-100">
                   <AlertCircle className="h-3 w-3 mr-2" /> {error}
                </motion.div>
              )}
           </div>

           <button 
             type="submit" 
             disabled={loading}
             className="w-full btn-primary py-5 bg-black flex items-center justify-center space-x-3 group relative overflow-hidden disabled:opacity-50"
           >
              {loading ? (
                <div className="flex items-center space-x-4">
                   <div className="h-2.5 w-2.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                   <div className="h-2.5 w-2.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                   <div className="h-2.5 w-2.5 bg-white rounded-full animate-bounce"></div>
                </div>
              ) : (
                <>
                  <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Initiate Command</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                </>
              )}
           </button>
        </form>

        <div className="mt-16 flex flex-col items-center space-y-6 pt-10 border-t border-legal-gray-50 relative overflow-hidden">
           <div className="flex items-center text-green-500 font-bold text-[9px] uppercase tracking-[0.3em] italic">
              <ShieldCheck className="h-4 w-4 mr-2 animate-pulse" />
              RSA-4096-ECC Protocol Active
           </div>
           <p className="text-[9px] text-legal-gray-300 uppercase tracking-[0.2em] font-bold text-center leading-relaxed">
              Unauthorized access to Administrative command interface is strictly monitored and archived for prosecution level evidence.
           </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
