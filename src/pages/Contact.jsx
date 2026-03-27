import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight, 
  Shield, 
  Lock, 
  AlertCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Database,
  CheckCircle2,
  Key
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema } from '../utils/zodSchemas';

const Contact = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, trigger, watch } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      org: '',
      matterType: '',
      message: '',
      urgency: 'Standard',
      pgpConsent: false
    }
  });

  const currentUrgency = watch('urgency');

  const nextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) fieldsToValidate = ['fullName', 'email', 'org'];
    if (step === 2) fieldsToValidate = ['matterType', 'message', 'urgency'];

    const result = await trigger(fieldsToValidate);
    if (result) setStep(prev => prev + 1);
  };

  const onSubmit = (data) => {
    console.log("Submitting secure inquiry:", data);
    setIsSubmitted(true);
  };

  const steps = [
    { title: 'Identity', desc: 'Professional Context' },
    { title: 'Matter', desc: 'Secure Briefing' },
    { title: 'Protocol', desc: 'Encrypted Consent' }
  ];

  if (isSubmitted) {
    return (
      <div className="pt-20 min-h-screen bg-legal-gray-900 flex items-center justify-center p-6 lg:p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_100%)]"></div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl w-full bg-white p-12 lg:p-16 shadow-2xl rounded-sm text-center relative z-10 border-t-8 border-legal-navy">
           <div className="mb-10 p-6 bg-legal-navy/5 text-legal-navy w-fit mx-auto rounded-full border border-legal-navy/10">
              <CheckCircle2 className="h-12 w-12" />
           </div>
           <h2 className="text-4xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-tighter italic leading-none">Inquiry <span className="text-legal-navy underline decoration-legal-navy/20 italic">Validated</span></h2>
           <p className="text-lg text-legal-gray-400 font-sans mb-12 font-light italic leading-relaxed px-6">
              "Your secure dossier has been transmitted to our global principals. A PGP-encrypted response will be delivered within 12 standard business hours."
           </p>
           <button onClick={() => window.location.href = '/'} className="btn-primary px-12 py-5 text-xs tracking-[0.4em] font-bold flex items-center justify-center mx-auto group">
              Terminate Session <ArrowRight className="ml-4 h-4 w-4 group-hover:translate-x-2 transition-transform" />
           </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-legal-gray-50 min-h-screen font-sans border-t border-legal-gray-100 overflow-hidden">
      <section className="bg-legal-gray-900 border-b border-white/5 py-24 md:py-32 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_100%)]"></div>
        <div className="absolute top-0 right-0 p-24 opacity-5 rotate-12 pointer-events-none">
           <Lock className="h-64 w-64 text-white" />
        </div>
        <div className="section-container relative z-10 px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="flex items-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-8">
               <ShieldCheck className="h-4 w-4 mr-3" />
               Lex Intelligence Access
            </div>
            <h1 className="text-4xl md:text-8xl font-serif font-bold text-white mb-10 uppercase tracking-tighter italic">Secure Inquiry <span className="text-legal-navy underline decoration-legal-navy/10 italic font-serif">Portal</span></h1>
            <p className="text-lg md:text-2xl text-legal-gray-400 font-sans max-w-3xl leading-relaxed italic font-light border-l-2 border-legal-navy/30 pl-8 md:pl-12">
               Initiating protocol. All transmissions are routed through our multi-layer encryption ledger.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 relative z-10 -mt-20 md:-mt-24 px-6 overflow-hidden">
        <div className="section-container max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 md:gap-20">
          
          {/* Progress Tracker */}
          <div className="lg:w-1/3 space-y-12">
             <div className="bg-white p-10 md:p-12 shadow-[0_40px_80px_-20px_rgba(31,71,136,0.1)] border border-legal-gray-100 rounded-sm">
                <h3 className="text-2xl font-serif font-bold text-legal-gray-800 mb-10 uppercase tracking-tight italic border-b-2 border-legal-gray-50 pb-6 uppercase tracking-widest">Protocol Status</h3>
                <div className="space-y-12">
                  {steps.map((s, i) => (
                    <div key={i} className="flex items-start group">
                      <div className={`h-10 w-10 md:h-12 md:w-12 flex items-center justify-center border-2 transition-all duration-700 font-serif font-bold shadow-sm ${
                        step > i + 1 ? 'bg-legal-navy border-legal-navy text-white' : 
                        step === i + 1 ? 'border-legal-navy text-legal-navy shadow-xl scale-110' : 
                        'border-legal-gray-100 text-legal-gray-200'
                      }`}>
                        {step > i + 1 ? <CheckCircle2 className="h-5 w-5" /> : `0${i + 1}`}
                      </div>
                      <div className="ml-6 md:ml-8">
                        <div className={`text-[11px] font-bold uppercase tracking-[0.3em] transition-colors duration-500 font-sans ${step >= i + 1 ? 'text-legal-gray-900' : 'text-legal-gray-300'}`}>{s.title}</div>
                        <div className={`text-[9px] font-bold uppercase tracking-[0.4em] mt-1 transition-colors duration-500 font-sans ${step >= i + 1 ? 'text-legal-navy' : 'text-legal-gray-300'}`}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-legal-gray-900 p-10 md:p-12 shadow-2xl text-white relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 transition-transform duration-1000 group-hover:scale-125">
                   <Key className="h-48 w-48 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-8 uppercase tracking-widest relative z-10 italic">Intelligence Archive</h3>
                <div className="space-y-8 relative z-10">
                   <div className="flex items-start">
                      <div className="p-3 bg-white/5 text-legal-navy mr-6 border border-white/10 group-hover:bg-legal-navy group-hover:text-white transition-all duration-500"><Shield className="h-4 w-4" /></div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">PGP INFRASTRUCTURE</div>
                        <div className="text-[9px] text-legal-gray-400 font-bold uppercase tracking-widest leading-loose">ENCRYPTED ARCHIVE ACCESS ACTIVE</div>
                      </div>
                   </div>
                   <div className="flex items-start group/li cursor-pointer">
                      <div className="p-3 bg-white/5 text-legal-navy mr-6 border border-white/10 group-hover:bg-legal-navy group-hover:text-white transition-all duration-500"><Database className="h-4 w-4" /></div>
                      <div className="group-hover/li:translate-x-2 transition-transform duration-500">
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">DOWNLOAD PUBLIC KEY</div>
                        <div className="text-[9px] text-legal-navy font-bold uppercase tracking-widest">RSA-4096-PKI-2026.asc</div>
                      </div>
                   </div>
                </div>
                <div className="mt-12 pt-8 border-t border-white/5 text-[9px] font-bold text-legal-gray-500 uppercase tracking-[0.3em] font-sans">
                   © LEGALEDGE SECURITY FOUNDATION
                </div>
             </div>
          </div>

          {/* Form Area */}
          <div className="lg:w-2/3 bg-white p-12 md:p-16 shadow-[0_40px_80px_-20px_rgba(31,71,136,0.1)] border border-legal-gray-100 rounded-sm relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-2 bg-legal-navy opacity-10 group-hover:opacity-100 transition-opacity duration-1000"></div>
             
             <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div 
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-12"
                    >
                      <div className="flex justify-between items-end border-b border-legal-gray-50 pb-8">
                         <h2 className="text-3xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter italic leading-none">Identity</h2>
                         <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-navy/30 font-sans">01 / 03</div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                         <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans">Full Name / Principal</label>
                            <input 
                              {...register('fullName')}
                              className={`w-full bg-legal-gray-50 border-b-2 p-5 focus:outline-none transition-all placeholder:text-legal-gray-200 text-xs font-bold tracking-[0.2em] font-sans ${errors.fullName ? 'border-red-500 bg-red-50/50' : 'border-legal-gray-100 focus:border-legal-navy active:bg-white'}`}
                              placeholder="REQUIRED"
                            />
                            {errors.fullName && <div className="text-[8px] font-bold text-red-500 uppercase tracking-widest flex items-center mt-2 group-hover:translate-x-1 transition-transform"><AlertCircle className="h-3 w-3 mr-2" /> {errors.fullName.message}</div>}
                         </div>
                         <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans">Secure Email Address</label>
                            <input 
                              {...register('email')}
                              className={`w-full bg-legal-gray-50 border-b-2 p-5 focus:outline-none transition-all placeholder:text-legal-gray-200 text-xs font-bold tracking-[0.2em] font-sans ${errors.email ? 'border-red-500 bg-red-50/50' : 'border-legal-gray-100 focus:border-legal-navy active:bg-white'}`}
                              placeholder="CONFIDENTIAL ROUTE"
                            />
                            {errors.email && <div className="text-[8px] font-bold text-red-500 uppercase tracking-widest flex items-center mt-2 group-hover:translate-x-1 transition-transform"><AlertCircle className="h-3 w-3 mr-2" /> {errors.email.message}</div>}
                         </div>
                      </div>
                      <div className="space-y-4">
                         <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans">Corporation / Organization</label>
                         <input 
                           {...register('org')}
                           className={`w-full bg-legal-gray-50 border-b-2 p-5 focus:outline-none transition-all placeholder:text-legal-gray-200 text-xs font-bold tracking-[0.2em] font-sans ${errors.org ? 'border-red-500 bg-red-50/50' : 'border-legal-gray-100 focus:border-legal-navy active:bg-white'}`}
                           placeholder="LEGAL ENTITY PREFERRED"
                         />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-12"
                    >
                      <div className="flex justify-between items-end border-b border-legal-gray-50 pb-8">
                         <h2 className="text-3xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter italic leading-none">The Briefing</h2>
                         <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-navy/30 font-sans">02 / 03</div>
                      </div>
                      
                      <div className="space-y-4">
                        <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans">Matter Classification</label>
                        <select 
                          {...register('matterType')}
                          className="w-full bg-legal-gray-50 border-b-2 border-legal-gray-100 p-5 focus:outline-none focus:border-legal-navy transition-all text-xs font-bold tracking-[0.2em] font-sans appearance-none uppercase"
                        >
                          <option value="">Select Domain</option>
                          <option value="Litigation">Strategic Litigation</option>
                          <option value="Mergers">Mergers & Acquisitions</option>
                          <option value="Intellectual Property">Intellectual Property</option>
                          <option value="Corporate">Corporate Transaction</option>
                          <option value="Other">Other Sensitive Matter</option>
                        </select>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans">Matter Summary</label>
                        <textarea 
                          {...register('message')}
                          rows="6"
                          className="w-full bg-legal-gray-50 border-b-2 border-legal-gray-100 p-5 focus:outline-none focus:border-legal-navy transition-all placeholder:text-legal-gray-200 text-xs font-bold tracking-[0.2em] font-sans uppercase resize-none leading-relaxed"
                          placeholder="Provide a high-level briefing of the strategic objective."
                        ></textarea>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-gray-400 font-sans">Strategic Urgency</label>
                        <div className="flex space-x-6 overflow-x-auto no-scrollbar pb-2">
                           {['Standard', 'Immediate', 'Critical'].map(u => (
                             <label key={u} className="cursor-pointer group">
                               <input type="radio" {...register('urgency')} value={u} className="hidden" />
                               <div className={`px-8 py-4 text-[9px] font-bold uppercase tracking-widest border transition-all duration-300 ${currentUrgency === u ? 'bg-legal-navy text-white border-legal-navy shadow-xl scale-105' : 'bg-legal-gray-50 text-legal-gray-400 border-legal-gray-100 hover:border-legal-navy/20'}`}>
                                  {u}
                               </div>
                             </label>
                           ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div 
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-12"
                    >
                      <div className="flex justify-between items-end border-b border-legal-gray-50 pb-8">
                         <h2 className="text-3xl font-serif font-bold text-legal-gray-900 uppercase tracking-tighter italic leading-none">Authorization</h2>
                         <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-navy/30 font-sans">03 / 03</div>
                      </div>

                      <div className="p-10 md:p-12 bg-legal-gray-900 text-white rounded-sm border-l-4 border-legal-navy shadow-2xl relative overflow-hidden group">
                         <div className="absolute top-0 right-0 p-8 opacity-5 -rotate-12 transition-transform duration-1000 group-hover:scale-150">
                            <ShieldCheck className="h-48 w-48 text-white" />
                         </div>
                         <h4 className="text-xl font-serif font-bold mb-8 uppercase tracking-widest border-b border-white/5 pb-4 italic">Lex Protocol Consent</h4>
                         <p className="text-[10px] text-legal-gray-400 font-sans font-bold tracking-[0.2em] leading-relaxed mb-10 uppercase italic">
                            "By initiating this secure handshake, I consent to the encryption and archiving of this session. All data is subject to our global confidentiality charter."
                         </p>
                         <label className="flex items-start space-x-6 cursor-pointer group/label">
                            <input {...register('pgpConsent')} type="checkbox" className="h-6 w-6 rounded-none bg-white/10 border-white/20 checked:bg-legal-navy transition-all cursor-pointer mt-0.5" />
                            <span className="text-[10px] font-bold text-white uppercase tracking-widest leading-loose italic group-hover/label:text-legal-navy transition-colors">Confirm secure intake protocol initiation.</span>
                         </label>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between items-center pt-10 border-t border-legal-gray-50">
                   {step > 1 && (
                     <button type="button" onClick={() => setStep(s => s - 1)} className="text-[10px] font-bold text-legal-gray-400 hover:text-legal-navy uppercase tracking-[0.4em] transition-all flex items-center group">
                        <ChevronRight className="h-4 w-4 mr-2 rotate-180 group-hover:-translate-x-2 transition-transform" /> Back
                     </button>
                   )}
                   <div className="flex-grow"></div>
                   {step < 3 ? (
                     <button type="button" onClick={nextStep} className="btn-primary px-12 py-5 text-[10px] tracking-[0.4em] font-bold flex items-center group shadow-[0_20px_40px_-5px_rgba(31,71,136,0.2)]">
                        Progress <ChevronRight className="ml-4 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                     </button>
                   ) : (
                     <button type="submit" className="btn-primary px-12 py-5 bg-black text-white text-[10px] tracking-[0.4em] font-bold flex items-center group shadow-[0_30px_60px_-10px_rgba(0,0,0,0.3)] hover:scale-105 transition-all">
                        Validate & Transmit <ShieldCheck className="ml-4 h-4 w-4 group-hover:rotate-12 transition-transform" />
                     </button>
                   )}
                </div>
             </form>
          </div>
        </div>
      </section>

      {/* Global Ledger Context */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
         <div className="section-container px-6 flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-legal-gray-900 mb-8 uppercase tracking-tighter italic leading-none">The <span className="text-legal-navy underline decoration-legal-navy/10 italic">Perimeter</span></h2>
            <div className="h-0.5 w-20 bg-legal-navy mb-10 opacity-20 group-hover:w-40 transition-all duration-700"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 w-full mt-10">
               {[
                 { icon: <MapPin className="h-8 w-8" />, title: 'Global Hub', info: '250 Vesey St, New York, NY' },
                 { icon: <Phone className="h-8 w-8" />, title: 'Secure Line', info: '+1 (212) 555-0198' },
                 { icon: <Mail className="h-8 w-8" />, title: 'Register Admin', info: 'private@legaledge.com' }
               ].map((item, i) => (
                 <div key={i} className="flex flex-col items-center group">
                    <div className="mb-8 p-6 bg-legal-gray-50 text-legal-navy border border-legal-gray-100 group-hover:bg-legal-navy group-hover:text-white transition-all transform shadow-xl group-hover:scale-110 duration-700">
                       {item.icon}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-legal-navy mb-2">{item.title}</div>
                    <div className="text-xs md:text-sm font-serif font-bold text-legal-gray-800 italic tracking-widest">{item.info}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Contact;
