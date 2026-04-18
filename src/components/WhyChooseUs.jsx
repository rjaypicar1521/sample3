import React from 'react';
import { Award, Shield, Target, Heart, Users, Leaf } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    { icon: <Award className="w-10 h-10" />, title: 'Best Quality', description: 'Lorem Ipsum is simply dummy text of the printing and typesg indtrysum has been the Ipsum dummy of the printing indus .' },
    { icon: <Shield className="w-10 h-10" />, title: 'Integrity', description: 'Lorem Ipsum is simply dummy text of the printing and typesg indtrysum has been the Ipsum dummy of the printing indus .' },
    { icon: <Target className="w-10 h-10" />, title: 'Strategy', description: 'Lorem Ipsum is simply dummy text of the printing and typesg indtrysum has been the Ipsum dummy of the printing indus .' },
    { icon: <Heart className="w-10 h-10" />, title: 'Safety', description: 'Lorem Ipsum is simply dummy text of the printing and typesg indtrysum has been the Ipsum dummy of the printing indus .' },
    { icon: <Users className="w-10 h-10" />, title: 'Community', description: 'Lorem Ipsum is simply dummy text of the printing and typesg indtrysum has been the Ipsum dummy of the printing indus .' },
    { icon: <Leaf className="w-10 h-10" />, title: 'Sustainability', description: 'Lorem Ipsum is simply dummy text of the printing and typesg indtrysum has been the Ipsum dummy of the printing indus .' },
  ];

  return (
    <section className="section-padding bg-[#1a1a1a] text-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-white">Why Choose us</h2>
          <p className="text-gray-400">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-8 border border-gray-700 hover:border-[#D4AF37] transition group">
              <div className="text-[#D4AF37] mb-4 flex justify-center group-hover:scale-110 transition">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
              <a href="#" className="inline-block mt-4 text-[#D4AF37] text-sm hover:underline">READ MORE</a>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="inline-block bg-[#D4AF37] text-white px-8 py-4 font-semibold text-sm hover:bg-[#B8962E] transition">
            VIEW ALL
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;