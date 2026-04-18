import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
      name: 'Richard Wagner',
      role: 'Building Worker',
    },
    {
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
      name: 'Lisa Anderson',
      role: 'Building Worker',
    },
    {
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
      name: 'Tommy Atkins',
      role: 'Building Worker',
    },
    {
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
      name: 'John Halpern',
      role: 'Building Worker',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Our team</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-3">
                    <a href="#" className="bg-white p-2 hover:bg-[#D4AF37] hover:text-white transition">
                      <Facebook size={18} />
                    </a>
                    <a href="#" className="bg-white p-2 hover:bg-[#D4AF37] hover:text-white transition">
                      <Twitter size={18} />
                    </a>
                    <a href="#" className="bg-white p-2 hover:bg-[#D4AF37] hover:text-white transition">
                      <Linkedin size={18} />
                    </a>
                    <a href="#" className="bg-white p-2 hover:bg-[#D4AF37] hover:text-white transition">
                      <Instagram size={18} />
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;