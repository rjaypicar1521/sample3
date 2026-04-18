import React from 'react';

const Projects = () => {
  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80',
      title: 'Bridge Construction',
      category: 'Building',
    },
    {
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80',
      title: 'Bridge Construction',
      category: 'Building',
    },
    {
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
      title: 'Road Construction',
      category: 'Infrastructure',
    },
    {
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80',
      title: 'Digging',
      category: 'Construction',
    },
    {
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80',
      title: 'Building',
      category: 'Commercial',
    },
    {
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
      title: 'Dam Construction',
      category: 'Infrastructure',
    },
    {
      image: 'https://images.unsplash.com/photo-1541976590-713941681591?w=400&q=80',
      title: 'Bridge Construction',
      category: 'Building',
    },
    {
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80',
      title: 'Office Construction',
      category: 'Commercial',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Latest Project</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden cursor-pointer">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="text-sm">{project.category}</span>
                  <h3 className="text-xl font-semibold mt-2">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;