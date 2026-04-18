import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'When was the Constitution adopted?',
      answer: 'Web design lorem Ipsum is simply dummy text of the printing and typesetting and industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type is specimen book. It has survived not only five centuries, but also the leap into and electronic typesetting, remaining essentially unchanged.',
    },
    {
      question: 'What is the necessity of the Preamble?',
      answer: 'Web design lorem Ipsum is simply dummy text of the printing and typesetting and industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type is specimen book. It has survived not only five centuries, but also the leap into and electronic typesetting, remaining essentially unchanged.',
    },
    {
      question: 'When did the Constitution come into force?',
      answer: 'Web design lorem Ipsum is simply dummy text of the printing and typesetting and industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type is specimen book. It has survived not only five centuries, but also the leap into and electronic typesetting, remaining essentially unchanged.',
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 border border-gray-200 bg-white"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="text-[#D4AF37]" />
                ) : (
                  <Plus className="text-[#D4AF37]" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;