import React from 'react';

const Blog = () => {
  const posts = [
    {
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80',
      title: 'Title of first blog post',
      date: '10 Dec 2026',
      author: 'John',
      comments: '0 comment',
      excerpt: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy since the when an printer .',
    },
    {
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80',
      title: 'Title of first blog post',
      date: '10 Dec 2026',
      author: 'John',
      comments: '0 comment',
      excerpt: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy since the when an printer .',
    },
    {
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
      title: 'Title of first blog post',
      date: '10 Dec 2026',
      author: 'John',
      comments: '0 comment',
      excerpt: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy since the when an printer .',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Latest blog post</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been tahe industry.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden mb-4">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-[#D4AF37] transition cursor-pointer">
                {post.title}
              </h3>
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <span>{post.date}</span>
                <span className="mx-2">|</span>
                <span>By {post.author}</span>
                <span className="mx-2">|</span>
                <span>{post.comments}</span>
              </div>
              <p className="text-gray-600 text-sm">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;