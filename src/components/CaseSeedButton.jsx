import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Database, Check, AlertCircle } from 'lucide-react';

const CaseSeedButton = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const cases = [
    { title: 'Corporate Contract Dispute 2024', area: 'Strategic Litigation', outcome: 'High Court Victory', summary: 'Successfully defended a Fortune 500 company in a $250M contract dispute.', year: 2024, confidentialId: 'LEA-2024-884-X', isLandmark: true },
    { title: 'Cross-Border M&A Transaction', area: 'Mergers & Acquisitions', outcome: 'Successful Closing', summary: 'Orchestrated a $1.2B merger between European and Asian tech conglomerates.', year: 2024, confidentialId: 'LEA-2024-112-M', isLandmark: false },
    { title: 'International Patent Defense', area: 'Intellectual Property', outcome: 'Favorable Settlement', summary: 'Defended a global pharmaceutical leader against a massive patent infringement claim.', year: 2023, confidentialId: 'LEA-2023-745-P', isLandmark: true },
    { title: 'AI Governance Compliance Framework', area: 'Regulatory Compliance', outcome: 'Global Certification', summary: 'Designed and implemented the world\'s first multi-jurisdictional AI ethics framework for a leading tech firm.', year: 2023, confidentialId: 'LEA-2023-991-G', isLandmark: true },
    { title: 'Executive Employment Arbitration', area: 'Employment Law', outcome: 'Unanimous Judgment', summary: 'Successfully resolved a high-profile dispute between a CEO and board of directors regarding incentive compensation.', year: 2022, confidentialId: 'LEA-2022-302-E', isLandmark: false },
    { title: 'Sustainable Tech IPO Advocacy', area: 'Corporate Law', outcome: 'Historical Exit', summary: 'Legal lead for the $4B public offering of a pioneering renewable energy infrastructure provider.', year: 2022, confidentialId: 'LEA-2022-556-C', isLandmark: true },
  ];

  const seedDatabase = async () => {
    setLoading(true);
    setError(null);
    try {
      const casesRef = collection(db, 'cases');
      for (const cs of cases) {
        await addDoc(casesRef, cs);
      }
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error("Seed failed: ", err);
      setError("Firebase setup required. Check .env and console.");
    } finally {
      setLoading(false);
    }
  };

  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <div className="fixed bottom-8 left-8 z-[200]">
      <button 
        onClick={seedDatabase}
        disabled={loading}
        className={`flex items-center space-x-3 px-6 py-4 rounded-full shadow-2xl transition-all duration-500 font-sans text-xs font-bold uppercase tracking-[0.2em] ${success ? 'bg-green-600 text-white' : error ? 'bg-red-600 text-white' : 'bg-legal-navy text-white hover:bg-black hover:scale-110 active:scale-95'}`}
      >
        {loading ? <div className="h-4 w-4 border-2 border-white border-t-transparent animate-spin rounded-full"></div> : success ? <Check className="h-4 w-4" /> : error ? <AlertCircle className="h-4 w-4" /> : <Database className="h-4 w-4" />}
        <span>{loading ? 'Seeding Database...' : success ? 'Historical Records Synchronized' : error ? 'Configuration Error' : 'Seed Case Analysis'}</span>
      </button>
    </div>
  );
};

export default CaseSeedButton;
