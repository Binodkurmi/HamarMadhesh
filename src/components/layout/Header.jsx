import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navigation = [
    { name: 'Home', href: '/' },
    { 
      name: 'News', 
      href: '/news',
      dropdown: ['Politics', 'Economy', 'Sports', 'Entertainment']
    },
    { name: 'Events', href: '/events' },
    { name: 'Culture', href: '/culture' },
    { name: 'Business', href: '/business' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const toggleDropdown = (name) => {
    if (openDropdown === name) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(name);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-yellow rounded-lg flex items-center justify-center">
              <span className="text-dark font-bold text-xl">HM</span>
            </div>
            <span className="text-2xl font-bold text-dark">
              Hamar<span className="text-primary-yellow">Madhesh</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="flex items-center space-x-1 text-dark font-medium hover:text-primary-yellow transition-colors focus:outline-none"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {openDropdown === item.name && (
                      <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border-t-4 border-primary-yellow">
                        {item.dropdown.map((dropItem) => (
                          <Link
                            key={dropItem}
                            to={`${item.href}/${dropItem.toLowerCase()}`}
                            className="block px-4 py-2 text-dark hover:bg-primary-yellow hover:text-dark transition-colors"
                            onClick={() => {
                              setOpenDropdown(null);
                              setIsOpen(false);
                            }}
                          >
                            {dropItem}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className="text-dark font-medium hover:text-primary-yellow transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-primary-yellow transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            {navigation.map((item) => (
              <div key={item.name} className="border-b border-gray-100 last:border-0">
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="w-full flex items-center justify-between py-3 text-dark font-medium hover:text-primary-yellow transition-colors"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Mobile Dropdown */}
                    {openDropdown === item.name && (
                      <div className="pl-4 pb-3">
                        {item.dropdown.map((dropItem) => (
                          <Link
                            key={dropItem}
                            to={`${item.href}/${dropItem.toLowerCase()}`}
                            className="block py-2 text-dark/70 hover:text-primary-yellow transition-colors"
                            onClick={() => {
                              setOpenDropdown(null);
                              setIsOpen(false);
                            }}
                          >
                            {dropItem}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className="block py-3 text-dark font-medium hover:text-primary-yellow transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;