import React from 'react';

const TermsOfService = () => {
  return (
    <div className="pt-20 bg-white min-h-screen font-sans">
      <section className="py-24 border-b border-legal-gray-100 bg-legal-gray-50">
        <div className="section-container max-w-4xl mx-auto">
          <h1 className="text-5xl font-serif font-bold text-legal-gray-800 mb-6 uppercase tracking-tight">Terms of Service</h1>
          <p className="text-sm uppercase tracking-widest text-legal-gray-400 font-bold mb-10">Last Updated: March 27, 2026</p>
          <div className="h-1 w-20 bg-legal-navy mb-12"></div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-container max-w-4xl mx-auto space-y-12 text-legal-gray-600 leading-relaxed font-sans">
           <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800">1. Attorney-Client Relationship</h2>
              <p>
                 Nothing on this website should be interpreted as legal advice. The transition of information through this website or its inquiry systems does not create an attorney-client relationship. An attorney-client relationship is only created through a written engagement letter signed by an authorized representative of LegalEdge Associates.
              </p>
           </div>
           
           <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800">2. No Guarantee of Results</h2>
              <p>
                 Case results discussed on this website are illustrative of the firm's experience and do not guarantee the same outcome in any other matter. Legal results depend on the specific facts and legal context of each case.
              </p>
           </div>

           <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800">3. Intellectual Property</h2>
              <p>
                 All content on this website, including but not limited to text, images, and design elements, is the exclusive intellectual property of LegalEdge Associates and is protected by copyright laws. Unauthorized reproduction is strictly prohibited.
              </p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
