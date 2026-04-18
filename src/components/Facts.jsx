import React from 'react';

const Facts = () => {
  const facts = [
    { number: '1150', label: 'PROJECT COMPLETED' },
    { number: '5223', label: 'HAPPY CLIENTS' },
    { number: '4522', label: 'WORKERS EMPLOYED' },
    { number: '25', label: 'YEARS EXPERIENCE' },
  ];

  return (
    <section className="section-padding bg-[#D4AF37]">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title text-white">AWESOME FACTS</h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In a metus pellentesque, 
            scelerisque ex sed, volutpat nisi. Curabitur tortor mi, eleifend ornare lobortis non.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facts.map((fact, index) => (
            <div key={index} className="text-center text-white">
              <span className="text-5xl font-bold block mb-2">{fact.number}</span>
              <span className="text-lg font-semibold">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facts;