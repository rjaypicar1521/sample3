import React from 'react';
import { Hammer, Wrench, Truck, Home } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Hammer className="w-12 h-12" />,
      title: 'Building',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Proin quis turpis eu nunc.',
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Renovation',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Proin quis turpis eu nunc.',
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: 'Digging',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Proin quis turpis eu nunc.',
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: 'Interior',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Proin quis turpis eu nunc.',
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 text-center border border-gray-100 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-[#D4AF37] mb-4 flex justify-center group-hover:scale-110 transition">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-6">{service.description}</p>
              <a
                href="#"
                className="text-[#D4AF37] font-semibold text-sm hover:underline"
              >
                READ MORE →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;