import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  ArrowRight, 
  Database, 
  ShieldCheck, 
  Lock, 
  ChevronDown, 
  ExternalLink,
  Table,
  LayoutGrid
} from 'lucide-react';
import CaseDetailsModal from '../components/CaseDetailsModal';
import { caseResultsService } from '../services/caseResultsService';

const CaseResults = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCase, setSelectedCase] = useState(null);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const data = await caseResultsService.getAllCases();
        setCases(data);
      } catch (error) {
        console.error("Error fetching cases:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  const filters = ['All', 'Corporate Law', 'Strategic Litigation', 'IP Strategy', 'M&A Advisors'];

  const filteredCases = cases.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || c.area === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="pt-20 bg-legal-gray-50 min-h-screen font-sans border-t border-legal-gray-100">
      <section className="bg-legal-gray-900 border-b border-white/5 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-24 opacity-5 rotate-12 pointer-events-none">
           <Database className="h-64 w-64 text-white" />
        </div>
        <div className="section-container relative z-10 px-6">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <div className="flex items-center text-legal-navy font-bold uppercase tracking-[0.4em] text-[10px] mb-8">
               <ShieldCheck className="h-4 w-4 mr-3" />
               The Strategic Ledger
            </div>
            <h1 className="text-4xl md:text-8xl font-serif font-bold text-white mb-10 uppercase tracking-tighter italic">Global Case <span className="text-legal-navy underline decoration-legal-navy/10 italic font-serif">Register</span></h1>
            <p className="text-lg md:text-2xl text-legal-gray-400 font-sans max-w-3xl leading-relaxed italic font-light border-l-2 border-legal-navy/30 pl-8 md:pl-12">
               Accessing the archive. Confidential outcomes from high-stakes transactions and landmark litigation globally.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white border-b border-legal-gray-100 sticky top-20 z-40 shadow-sm overflow-hidden">
        <div className="section-container px-6 flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0">
          <div className="flex items-center space-x-6 w-full lg:w-auto overflow-x-auto no-scrollbar pb-4 lg:pb-0">
             <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden flex items-center space-x-2 bg-legal-gray-100 p-3 rounded-sm text-legal-gray-800"
             >
                <Filter className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Filter</span>
             </button>
             <div className="hidden lg:flex items-center space-x-4">
                {filters.map(f => (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full transition-all duration-500 whitespace-nowrap shadow-sm border ${
                      activeFilter === f ? 'bg-legal-navy text-white border-legal-navy shadow-lg' : 'bg-legal-gray-50 text-legal-gray-400 border-legal-gray-100 hover:border-legal-navy hover:text-legal-navy'
                    }`}
                  >
                    {f}
                  </button>
                ))}
             </div>
          </div>

          <div className="flex items-center space-x-6 w-full lg:w-auto">
             <div className="relative flex-grow lg:w-80 group">
                <Search className="h-4 w-4 absolute left-4 top-1/2 transform -translate-y-1/2 text-legal-gray-400 group-focus-within:text-legal-navy transition-colors" />
                <input
                  type="text"
                  placeholder="QUERY LEDGER..."
                  className="w-full bg-legal-gray-50 border border-legal-gray-100 p-3 pl-12 focus:outline-none focus:ring-1 focus:ring-legal-navy/20 focus:border-legal-navy/10 text-xs font-sans tracking-[0.2em] transition-all rounded-sm uppercase font-bold text-legal-gray-700"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <div className="hidden sm:flex items-center bg-legal-gray-50 p-1 border border-legal-gray-100 rounded-sm">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-all ${viewMode === 'grid' ? 'bg-white text-legal-navy shadow-md' : 'text-legal-gray-300'}`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setViewMode('table')}
                  className={`p-2 transition-all ${viewMode === 'table' ? 'bg-white text-legal-navy shadow-md' : 'text-legal-gray-300'}`}
                >
                  <Table className="h-4 w-4" />
                </button>
             </div>
          </div>
        </div>
        
        <AnimatePresence>
          {isFilterOpen && (
             <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               exit={{ opacity: 0, height: 0 }}
               className="lg:hidden px-6 pt-6 flex flex-wrap gap-4"
             >
                {filters.map(f => (
                  <button
                    key={f}
                    onClick={() => { setActiveFilter(f); setIsFilterOpen(false); }}
                    className={`px-5 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full border transition-all ${
                      activeFilter === f ? 'bg-legal-navy text-white border-legal-navy' : 'bg-white text-legal-gray-400 border-legal-gray-100'
                    }`}
                  >
                    {f}
                  </button>
                ))}
             </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="py-24 md:py-32">
        <div className="section-container px-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-40 space-y-10">
               <div className="flex items-center space-x-6">
                  <div className="h-3 w-3 bg-legal-navy rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="h-3 w-3 bg-legal-navy rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="h-3 w-3 bg-legal-navy rounded-full animate-bounce"></div>
               </div>
               <div className="text-[11px] font-bold text-legal-gray-400 uppercase tracking-[0.4em]">decrypting register...</div>
            </div>
          ) : filteredCases.length === 0 ? (
            <div className="text-center py-40 bg-white border border-legal-gray-100 shadow-2xl rounded-sm">
               <Database className="h-20 w-20 text-legal-gray-100 mx-auto mb-10" />
               <h3 className="text-3xl font-serif font-bold text-legal-gray-800 mb-6 italic uppercase tracking-tighter leading-none">Record Not Found</h3>
               <p className="text-legal-gray-400 text-sm md:text-base font-light italic mb-10 uppercase tracking-widest leading-relaxed px-12">"The query returned no verified matches in the current register segment."</p>
               <button onClick={() => {setSearchTerm(''); setActiveFilter('All');}} className="text-legal-navy font-bold text-[10px] uppercase tracking-[0.4em] border-b border-legal-navy/10 hover:border-legal-navy transition-all pb-1">Reset Directives</button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
              {filteredCases.map((c, index) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-12 md:p-16 shadow-[0_40px_80px_-20px_rgba(31,71,136,0.1)] border border-legal-gray-100 group transition-all duration-1000 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer relative overflow-hidden"
                  onClick={() => setSelectedCase(c)}
                >
                  <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-legal-navy transition-all duration-700 opacity-20"></div>
                  <div className="absolute -bottom-8 -right-8 opacity-[0.02] group-hover:opacity-10 transition-all duration-1000 rotate-12 group-hover:translate-x-4 group-hover:-translate-y-4">
                     <Lock className="h-48 w-48 text-legal-navy" />
                  </div>
                  
                  <div className="w-full md:w-3/4 mb-10 md:mb-0 relative z-10">
                    <div className="flex items-center space-x-6 text-[10px] font-bold uppercase tracking-[0.4em] mb-6">
                       <span className="text-legal-navy bg-legal-navy/5 px-2 py-0.5">{c.area}</span>
                       <span className="text-legal-gray-300">|</span>
                       <span className="text-legal-gray-400">{c.id}</span>
                    </div>
                    <h3 className="text-3xl md:text-5xl font-serif font-bold text-legal-gray-900 group-hover:text-legal-navy transition-all duration-500 mb-8 uppercase tracking-tighter italic leading-[1.1]">{c.title}</h3>
                    <p className="text-legal-gray-400 font-sans text-sm md:text-base font-light italic mb-8 max-w-xl group-hover:text-legal-gray-600 transition-colors">
                       Outcome: <span className="text-legal-gray-900 font-bold uppercase tracking-widest">{c.outcome}</span>
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end w-full md:w-auto relative z-10">
                    <div className="p-6 md:p-8 bg-legal-gray-50 text-legal-gray-300 group-hover:bg-legal-navy group-hover:text-white transition-all transform shadow-2xl group-hover:scale-110 duration-500">
                       <ArrowRight className="h-8 w-8" />
                    </div>
                    <div className="mt-8 text-[9px] font-bold uppercase tracking-[0.3em] text-legal-gray-300 group-hover:text-legal-navy transition-colors italic">Secure Detail</div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 md:p-16 rounded-sm shadow-2xl border border-legal-gray-100 overflow-x-auto">
               <table className="w-full text-left font-sans min-w-[800px]">
                  <thead>
                     <tr className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-navy border-b-2 border-legal-gray-100 italic">
                        <th className="py-8 px-4">Register Reference</th>
                        <th className="py-8 px-4">Matter Domain</th>
                        <th className="py-8 px-4">Strategic Outcome</th>
                        <th className="py-8 px-4 text-center">Protocol Reference</th>
                        <th className="py-8 px-4"></th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-legal-gray-50">
                     {filteredCases.map((c, i) => (
                       <tr key={i} className="hover:bg-legal-gray-50/50 transition-colors group cursor-pointer" onClick={() => setSelectedCase(c)}>
                          <td className="py-8 px-4">
                             <div className="text-xs font-bold text-legal-gray-900 uppercase tracking-tighter group-hover:text-legal-navy transition-colors">{c.title}</div>
                          </td>
                          <td className="py-8 px-4">
                             <div className="text-[10px] font-bold uppercase tracking-widest text-legal-gray-500 italic">{c.area}</div>
                          </td>
                          <td className="py-8 px-4">
                             <div className="text-[10px] font-bold uppercase tracking-widest text-legal-navy bg-legal-navy/5 px-3 py-1 inline-block italic">{c.outcome}</div>
                          </td>
                          <td className="py-8 px-4 text-center">
                             <div className="text-[11px] font-mono font-bold text-legal-gray-400 uppercase tracking-tighter">{c.id}</div>
                          </td>
                          <td className="py-8 px-4 text-right">
                             <button className="p-4 text-legal-gray-200 hover:text-legal-navy hover:scale-125 transition-all shadow-sm">
                                <ArrowRight className="h-5 w-5" />
                             </button>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          )}
        </div>
      </section>

      {/* Trust & Methodology Preview */}
      <section className="py-24 md:py-32 bg-legal-gray-900 text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#1F4788_0%,transparent_100%)]"></div>
         <div className="section-container relative z-10 px-6 text-center">
            <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8 uppercase tracking-tighter italic">Strategic <span className="text-legal-navy underline decoration-legal-navy/20 italic font-serif">Veracity</span></h2>
            <p className="text-lg md:text-xl text-legal-gray-400 max-w-3xl mx-auto font-light italic leading-relaxed border-x-2 border-legal-navy/20 px-12 md:px-20">
               "Truth through outcome." Our case register represents verified benchmarks of excellence across global jurisdictions and sensitive transactions.
            </p>
            <div className="mt-20 flex flex-col md:flex-row justify-center items-center space-y-10 md:space-y-0 md:space-x-20">
               {[
                 { label: 'Verified Outcomes', value: '100%' },
                 { label: 'Global Jurisdictions', value: '42' },
                 { label: 'Register Valuation', value: '$16.4B' }
               ].map((stat, i) => (
                 <div key={i} className="flex flex-col items-center group">
                    <div className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 group-hover:text-legal-navy transition-colors">{stat.value}</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-legal-gray-500">{stat.label}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <AnimatePresence>
        {selectedCase && (
          <CaseDetailsModal 
            isOpen={!!selectedCase} 
            onClose={() => setSelectedCase(null)} 
            caseData={selectedCase} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CaseResults;
