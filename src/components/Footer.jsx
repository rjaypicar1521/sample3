import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          {/* About */}
          <div>
            <div className="w-48 h-12 bg-white flex items-center justify-center mb-6">
              <span className="text-[#D4AF37] text-xl font-bold">MMT Corporation</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Thewebmax ipsum dolor sit amet, interior adipiscing elit, sed diam nonummy nibh is euismod tincidunt ut laoreet dolore agna aliquam erat . wisi enim ad minim veniam, quis tation.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-[#D4AF37] p-2 hover:bg-white hover:text-[#D4AF37] transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-[#D4AF37] p-2 hover:bg-white hover:text-[#D4AF37] transition">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-[#D4AF37] p-2 hover:bg-white hover:text-[#D4AF37] transition">
                <Linkedin size={18} />
              </a>
              <a href="#" className="bg-[#D4AF37] p-2 hover:bg-white hover:text-[#D4AF37] transition">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Resent Post */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Resent Post</h3>
            <div className="space-y-4">
              <div className="cursor-pointer group">
                <span className="text-[#D4AF37] text-sm">20 Mar</span>
                <h4 className="text-white text-sm group-hover:text-[#D4AF37] transition">Blog title first</h4>
                <span className="text-gray-500 text-xs">By Admin</span>
              </div>
              <div className="cursor-pointer group">
                <span className="text-[#D4AF37] text-sm">30 Mar</span>
                <h4 className="text-white text-sm group-hover:text-[#D4AF37] transition">Blog title first</h4>
                <span className="text-gray-500 text-xs">By Admin</span>
              </div>
              <div className="cursor-pointer group">
                <span className="text-[#D4AF37] text-sm">31 Mar</span>
                <h4 className="text-white text-sm group-hover:text-[#D4AF37] transition">Blog title first</h4>
                <span className="text-gray-500 text-xs">By Admin</span>
              </div>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Useful links</h3>
            <ul className="space-y-3">
              {['About', 'FAQ', 'Career', 'Our Team', 'Services', 'Gallery'].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-[#D4AF37] text-sm transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Newsletter</h3>
            <div className="flex mb-6">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-gray-800 text-white border border-gray-700 focus:border-[#D4AF37] outline-none"
              />
              <button className="bg-[#D4AF37] px-4 py-3 font-semibold text-sm hover:bg-[#B8962E] transition">
                SUBSCRIBE
              </button>
            </div>

            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-[#D4AF37]" />
                <span>No.123 Chalingt Gates, Supper market New York</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#D4AF37]" />
                <span>+41 555 888 9585</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#D4AF37]" />
                <span>info@demo.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#111] py-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© 2026 Your Company. All Rights Reserved. Designed By thewebmax.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#D4AF37] transition">Terms & Condition</a>
              <a href="#" className="hover:text-[#D4AF37] transition">Privacy Policy</a>
              <a href="#" className="hover:text-[#D4AF37] transition">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;