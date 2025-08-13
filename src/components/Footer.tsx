import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-amber-500 mb-4">Savoria</h3>
            <p className="text-gray-300 mb-6">
              Creating unforgettable dining experiences with exceptional cuisine, 
              warm hospitality, and a passion for culinary excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="text-gray-300 hover:text-amber-500 transition-colors">Menu</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#gallery" className="text-gray-300 hover:text-amber-500 transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="text-gray-300 hover:text-amber-500 transition-colors">Reviews</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-amber-500 transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Dine In</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Takeout</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Delivery</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Catering</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Private Events</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors">Wine Tasting</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 mt-1" />
                <div>
                  <p className="text-gray-300">123 Gourmet Street</p>
                  <p className="text-gray-300">Food City, FC 12345</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500" />
                <p className="text-gray-300">(555) 123-4567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500" />
                <p className="text-gray-300">info@savoria.com</p>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-semibold mb-2">Hours</h5>
              <div className="text-sm text-gray-300">
                <p>Mon-Fri: 11:00 AM - 11:00 PM</p>
                <p>Sat: 10:00 AM - 12:00 AM</p>
                <p>Sun: 10:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-300 mb-4">Subscribe to our newsletter for special offers and updates</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-amber-500 focus:outline-none"
              />
              <button className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Savoria Restaurant. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;