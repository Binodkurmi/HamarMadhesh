import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="text-primary-yellow">Hamar</span>Madhesh
            </h3>
            <p className="text-gray-400 mb-4">
              Your trusted source for Madhesh news, culture, and community updates.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-yellow">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Latest News
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/culture" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Culture
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-yellow">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/news/politics" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Politics
                </Link>
              </li>
              <li>
                <Link to="/news/business" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Business
                </Link>
              </li>
              <li>
                <Link to="/news/sports" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Sports
                </Link>
              </li>
              <li>
                <Link to="/culture" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Culture & Arts
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-primary-yellow transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-yellow">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-yellow flex-shrink-0 mt-1" />
                <span className="text-gray-400">Janakpur, Madhesh Province, Nepal</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-yellow" />
                <span className="text-gray-400">+977-41-520XXX</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-yellow" />
                <span className="text-gray-400">info@hamarmadhesh.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} HamarMadhesh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;