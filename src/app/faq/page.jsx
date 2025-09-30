// app/faq/page.jsx
'use client';

import React, { useState } from 'react';

const FAQPage = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqData = [
    {
      question: "What types of resin art do you create?",
      answer: "We specialize in a variety of resin art including geode art, river tables, resin jewelry, coasters, wall art, and custom commissioned pieces. Each piece is handmade with attention to detail and quality."
    },
    {
      question: "How long does it take to create a custom resin piece?",
      answer: "The creation time varies depending on the complexity and size of the piece. Generally, it takes between 2-4 weeks from conception to completion. This includes design consultation, creation, curing time, and finishing touches."
    },
    {
      question: "How do I care for my resin art?",
      answer: "Resin art is relatively low maintenance. Simply dust with a soft, dry cloth. Avoid using harsh chemicals or abrasive cleaners. Keep your resin pieces out of direct sunlight for extended periods to prevent yellowing over time."
    },
    {
      question: "Are your products food-safe?",
      answer: "While we use high-quality, non-toxic resins, not all our pieces are certified food-safe. Our coasters and table tops are sealed with food-safe epoxy, but we recommend using placemats or trivets for hot items. Please specify if you need a food-safe product when ordering."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship worldwide. Shipping costs and delivery times vary by location. We carefully package each piece to ensure it arrives safely. Please contact us for specific shipping quotes to your country."
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns within 14 days of delivery for unused items in their original packaging. Custom commissions are non-refundable unless damaged during shipping. If your item arrives damaged, please contact us within 48 hours with photos of the damage."
    },
    {
      question: "Can I request custom colors for my piece?",
      answer: "Absolutely! We encourage custom color requests. During the ordering process, you can specify your color preferences, and we'll work with you to create a piece that matches your vision perfectly."
    },
    {
      question: "How durable is resin art?",
      answer: "High-quality resin art is quite durable and resistant to moisture, yellowing (with UV protection), and mild chemicals. While it's scratch-resistant, we recommend using coasters under hot cups and avoiding sharp objects directly on the surface."
    }
  ];

  return (
    <div className="min-h-screen mt-[170px] bg-gradient-to-br from-sky-50 via-white to-pink-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-2000"></div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes accordionOpen {
          from {
            max-height: 0;
            opacity: 0;
          }
          to {
            max-height: 200px;
            opacity: 1;
          }
        }
        
        @keyframes accordionClose {
          from {
            max-height: 200px;
            opacity: 1;
          }
          to {
            max-height: 0;
            opacity: 0;
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-slideInUp {
          animation: slideInUp 0.6s ease-out forwards;
        }
        
        .animate-accordion-open {
          animation: accordionOpen 0.3s ease-out forwards;
        }
        
        .animate-accordion-close {
          animation: accordionClose 0.3s ease-out forwards;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #0ea5e9, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .faq-item {
          transition: all 0.3s ease;
        }
        
        .faq-item:hover {
          transform: translateX(4px);
        }
      `}</style>

      {/* Header Section */}
      <div className="relative bg-white/80 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4 text-center animate-slideInUp">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our resin art products and services
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* FAQ Items */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            {faqData.map((item, index) => (
              <div 
                key={index} 
                className={`faq-item border-b border-gray-100 last:border-b-0 transition-all duration-300 ${
                  openItems[index] ? 'bg-gradient-to-r from-sky-50/50 to-pink-50/50' : ''
                }`}
              >
                <button
                  className="w-full px-8 py-6 text-left focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 rounded-lg"
                  onClick={() => toggleItem(index)}
                  aria-expanded={openItems[index]}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-sky-500 to-pink-500 rounded-full flex items-center justify-center mt-1">
                        <span className="text-white font-semibold text-sm">{index + 1}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 pr-4">{item.question}</h3>
                    </div>
                    <svg
                      className={`w-6 h-6 text-gray-500 transform transition-transform duration-300 flex-shrink-0 ${
                        openItems[index] ? 'rotate-180 text-sky-500' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openItems[index] 
                      ? 'max-h-48 opacity-100 animate-accordion-open' 
                      : 'max-h-0 opacity-0 animate-accordion-close'
                  }`}
                >
                  <div className="px-8 pb-6 ml-12">
                    <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-pink-400 rounded-full mb-4"></div>
                    <p className="text-gray-600 text-lg leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions section */}
          <div className="mt-12 bg-gradient-to-r from-sky-500 to-pink-500 p-8 rounded-2xl shadow-xl text-center animate-slideInUp">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Still Have Questions?
              </h2>
              <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our team is here to help you create the perfect resin art piece.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 font-semibold shadow-lg"
                >
                  Contact Us Directly
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </a>
                <a
                  href="https://wa.me/7259685931?text=Hi, I have a question about your resin art products"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transform hover:scale-105 transition-all duration-300 font-semibold shadow-lg"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.187-3.55-8.444"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* Quick Tips Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Fast Response</h3>
              <p className="text-gray-600 text-sm">We typically respond within 2 hours during business days</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Expert Advice</h3>
              <p className="text-gray-600 text-sm">Get guidance from experienced resin art specialists</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Custom Solutions</h3>
              <p className="text-gray-600 text-sm">We tailor our services to meet your specific needs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;