import React from 'react';

const Clients = () => {
  const clients = [
    { name: 'Client 1', logo: '🏢' },
    { name: 'Client 2', logo: '🏭' },
    { name: 'Client 3', logo: '🏗️' },
    { name: 'Client 4', logo: '🏢' },
    { name: 'Client 5', logo: '🏭' },
    { name: 'Client 6', logo: '🏗️' },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Client</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 border border-gray-200 hover:border-[#D4AF37] hover:shadow-md transition cursor-pointer"
            >
              <span className="text-4xl">{client.logo}</span>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-[#1a1a1a] p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">We are ready to build your dream tell us more about your project</h2>
          <p className="text-gray-400 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse viverra mauris eget tortor.</p>
          <a
            href="#"
            className="inline-block bg-[#D4AF37] text-white px-8 py-4 font-semibold text-sm hover:bg-[#B8962E] transition"
          >
            CONTACT US
          </a>
        </div>
      </div>
    </section>
  );
};

export default Clients;