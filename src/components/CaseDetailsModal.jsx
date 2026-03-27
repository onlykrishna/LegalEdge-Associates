import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, MapPin, Calendar, FileText, ChevronRight } from 'lucide-react';

const CaseDetailsModal = ({ isOpen, onClose, caseData }) => {
  if (!caseData) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-legal-gray-900/40 backdrop-blur-xl"
          ></motion.div>
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-white w-full max-w-4xl shadow-2xl overflow-hidden border border-legal-gray-100 flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[90vh]"
          >
            <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-legal-gray-50 text-legal-gray-400 hover:text-legal-navy hover:shadow-lg transition-all rounded-full z-10">
              <X className="h-6 w-6" />
            </button>

            <div className="w-full md:w-2/5 p-10 bg-legal-gray-900 text-white flex flex-col justify-between overflow-y-auto">
               <div className="space-y-8">
                  <div className="inline-flex items-center text-legal-navy font-bold uppercase tracking-[0.3em] text-[10px] bg-white px-3 py-1.5 rounded-sm">
                     <ShieldCheck className="h-3 w-3 mr-2" />
                     Confidential
                  </div>
                  <h2 className="text-4xl font-serif font-bold leading-tight">{caseData.title}</h2>
                  <div className="space-y-6 pt-4">
                     <div className="flex items-center text-sm font-sans">
                        <Calendar className="h-5 w-5 mr-3 text-legal-navy" />
                        <span className="text-legal-gray-300 font-bold uppercase tracking-widest text-xs">Verdict: {caseData.year}</span>
                     </div>
                     <div className="flex items-center text-sm font-sans">
                        <MapPin className="h-5 w-5 mr-3 text-legal-navy" />
                        <span className="text-legal-gray-300 font-bold uppercase tracking-widest text-xs">Global Jurisdiction</span>
                     </div>
                  </div>
               </div>

               <div className="mt-20 pt-10 border-t border-legal-gray-700/50">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-legal-gray-500 mb-4">Verification Ledger</div>
                  <div className="text-xs font-sans text-legal-gray-400 font-light font-mono bg-legal-gray-800/50 p-4 border-l-2 border-legal-navy">
                     Block-ID: {Math.random().toString(36).substring(7).toUpperCase()}<br />
                     Hash-Reference: {caseData.confidentialId}
                  </div>
               </div>
            </div>

            <div className="w-full md:w-3/5 p-12 bg-white overflow-y-auto font-sans">
               <div className="space-y-10">
                  <div className="space-y-4">
                     <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-legal-navy mb-2 flex items-center">
                        <FileText className="h-4 w-4 mr-2" /> Strategic Objective
                     </h4>
                     <p className="text-lg text-legal-gray-700 font-light italic leading-relaxed border-l-2 border-legal-navy/10 pl-6">
                        Objective: Successfully defend the global interests of our client through meticulous legal maneuvering and superior strategic foresight.
                     </p>
                  </div>

                  <div className="space-y-4">
                     <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-legal-gray-400 mb-2">The Challenge</h4>
                     <p className="text-legal-gray-600 leading-relaxed">
                        Complex multi-jurisdictional regulations and aggressive counter-strategies from opposing counsel posed significant risks to the client's $250M assets. The matter required deep understanding of {caseData.area} and swift execution of a robust defense plan.
                     </p>
                  </div>

                  <div className="space-y-4">
                     <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-legal-gray-400 mb-2">Outcome & Impact</h4>
                     <p className="text-legal-gray-800 font-bold text-xl mb-4 italic">
                        Result: {caseData.outcome}
                     </p>
                     <p className="text-legal-gray-600 leading-relaxed">
                       {caseData.summary} We secured complete immunity for the stakeholders and established a new precedent in {caseData.area}.
                     </p>
                  </div>

                  <button className="btn-primary w-full flex items-center justify-center font-bold uppercase tracking-widest text-xs group mt-12 py-5 shadow-2xl">
                     Schedule Consultation for similar matters
                     <ChevronRight className="h-4 w-4 ml-3 group-hover:translate-x-2 transition-transform" />
                  </button>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CaseDetailsModal;
