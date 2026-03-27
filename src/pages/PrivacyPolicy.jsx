import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="pt-20 bg-white min-h-screen font-sans">
      <section className="py-24 border-b border-legal-gray-100 bg-legal-gray-50">
        <div className="section-container max-w-4xl mx-auto">
          <h1 className="text-5xl font-serif font-bold text-legal-gray-800 mb-6 uppercase tracking-tight">Privacy Policy</h1>
          <p className="text-sm uppercase tracking-widest text-legal-gray-400 font-bold mb-10">Last Updated: March 27, 2026</p>
          <div className="h-1 w-20 bg-legal-navy mb-12"></div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-container max-w-4xl mx-auto space-y-12">
           <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800">1. Information Collection</h2>
              <p className="text-legal-gray-600 leading-relaxed">
                 We collect minimal information necessary to fulfill your legal requests and provide strategic advice. All data provided through our secure inquiry systems is encrypted and handled with the highest degree of professional confidentiality.
              </p>
           </div>
           
           <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800">2. Data Security</h2>
              <p className="text-legal-gray-600 leading-relaxed">
                 Our systems utilize military-grade encryption and PGP protocols for all client communications. We do not store plain-text case details on public-facing servers.
              </p>
           </div>

           <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-legal-gray-800">3. Third Party Disclosures</h2>
              <p className="text-legal-gray-600 leading-relaxed">
                 LegalEdge Associates does not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website or conducting our business, as long as those parties agree to keep this information confidential.
              </p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
