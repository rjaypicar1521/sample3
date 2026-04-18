import React from 'react';

const About = () => {
  const services = [
    { title: 'Building', description: 'Lorem ipsum dolor sit piscing sed diam nonmy end .' },
    { title: 'Renovation', description: 'Lorem ipsum dolor sit piscing sed diam nonmy end .' },
    { title: 'Digging', description: 'Lorem ipsum dolor sit piscing sed diam nonmy end .' },
    { title: 'Interior', description: 'Lorem ipsum dolor sit piscing sed diam nonmy end .' },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80"
              alt="About Company"
              className="w-full rounded-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] text-white p-8 text-center">
              <span className="text-4xl font-bold">25</span>
              <p className="text-sm">Years Experience</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="section-title">About Company</h2>
            <p className="text-gray-600 mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the when 
              an unknown galley.
            </p>
            <p className="text-gray-600 mb-8">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
              when an unknown printer took a galley of type and scrambled it to make a type 
              specimen book. remaining essentially unchanged. It was popularised in the with the .
            </p>
            <a
              href="#"
              className="inline-block bg-[#D4AF37] text-white px-8 py-4 font-semibold text-sm hover:bg-[#B8962E] transition"
            >
              READ MORE
            </a>

            {/* Services Grid */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {services.map((service, index) => (
                <div key={index} className="border border-gray-200 p-4 hover:border-[#D4AF37] transition cursor-pointer group">
                  <h4 className="font-semibold text-lg mb-2 group-hover:text-[#D4AF37] transition">{service.title}</h4>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;