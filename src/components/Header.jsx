import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Search } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    { name: 'Home', hasDropdown: true },
    { name: 'Pages', hasDropdown: true },
    { name: 'Features', hasDropdown: true },
    { name: 'Product', hasDropdown: true },
    { name: 'Blog', hasDropdown: true },
    { name: 'Elements', hasDropdown: true },
  ];

  const dropdownItems = {
    Home: ['Home 1', 'Home 2', 'Home 3', 'Home 4', 'Home 5'],
    Pages: ['About Us', 'FAQ', 'Career', 'Portfolio', 'Our Team', 'Services', 'Gallery', 'Error', 'Contact Us'],
    Features: ['Header Styles', 'Footer Fixed', 'Footer Light', 'Footer Dark'],
    Product: ['Product', 'Product Detail', 'Shopping Cart', 'Wishlist', 'Checkout'],
    Blog: ['Media List', 'Media Grid', 'Half Image', 'Large Image', 'Grid', 'Single'],
    Elements: ['Animations', 'Accordions', 'Alert Box', 'Buttons', 'Clients', 'Counters', 'Icons', 'Pricing Table', 'Tabs', 'Testimonials'],
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-48 h-12 bg-[#1a1a1a] flex items-center justify-center">
              <span className="text-white text-xl font-bold">MMT Corporation</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <div key={index} className="relative group">
                <button className="text-gray-700 hover:text-[#D4AF37] font-medium text-sm py-4 flex items-center gap-1">
                  {item.name}
                  {item.hasDropdown && <span className="text-xs">▼</span>}
                </button>
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 bg-white shadow-lg min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {dropdownItems[item.name]?.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href="#"
                        className="block px-4 py-3 text-gray-700 hover:bg-[#D4AF37] hover:text-white text-sm border-b border-gray-100"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center space-x-6">
            <button className="text-gray-700 hover:text-[#D4AF37]">
              <Search size={20} />
            </button>
            <div className="relative cursor-pointer">
              <ShoppingCart size={20} className="text-gray-700 hover:text-[#D4AF37]" />
              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">4</span>
            </div>
            <a href="#" className="bg-[#D4AF37] text-white px-6 py-3 font-semibold text-sm hover:bg-[#B8962E] transition">
              GET A QUOTE
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="container mx-auto py-4">
            {navItems.map((item, index) => (
              <div key={index} className="py-2">
                <button
                  className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                  onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                >
                  {item.name}
                  {item.hasDropdown && <span className="text-xs">▼</span>}
                </button>
                {item.hasDropdown && activeDropdown === index && (
                  <div className="pl-4 mt-2">
                    {dropdownItems[item.name]?.map((subItem, subIndex) => (
                      <a key={subIndex} href="#" className="block py-2 text-gray-600 text-sm">
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <a href="#" className="inline-block bg-[#D4AF37] text-white px-6 py-3 font-semibold text-sm">
                GET A QUOTE
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;