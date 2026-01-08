import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { q: "How does the system reduce manual labour?", a: "By automating checks via RFID and AI feeders, farms see a 30% reduction in labor requirements." },
    { q: "How does the system help prevent herd mortality?", a: "Health tags identify symptoms like temperature spikes early for proactive intervention." },
    { q: "What role does traceability play for export farms?", a: "Provides granular digital records ensuring export market compliance." },
    { q: "Is the system effective in remote environments?", a: "Yes. LoRaWAN tech transmits data over long distances without high-speed internet." }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h3 className="text-3xl font-black text-center mb-12">Expert Guidance</h3>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-6 bg-gray-50 rounded-2xl hover:bg-green-50 transition-all text-left"
              >
                <span className="font-bold text-gray-800">{faq.q}</span>
                <i className={`fas fa-chevron-down transition-transform ${openIndex === i ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-40' : 'max-h-0'}`}>
                <p className="p-6 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;