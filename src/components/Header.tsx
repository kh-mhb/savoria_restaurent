import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      {/* Top Bar */}
      <div className="bg-amber-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>123 Gourmet Street, Food City</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Open: Mon-Sun 11:00 AM - 11:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-amber-600">
            Savoria
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-gray-800 hover:text-amber-600 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('menu')} className="text-gray-800 hover:text-amber-600 transition-colors">
              Menu
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-800 hover:text-amber-600 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-800 hover:text-amber-600 transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('reviews')} className="text-gray-800 hover:text-amber-600 transition-colors">
              Reviews
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-800 hover:text-amber-600 transition-colors">
              Contact
            </button>
            <button className="bg-amber-600 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition-colors">
              Reserve Table
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
            <div className="px-4 py-6 space-y-4">
              <button onClick={() => scrollToSection('hero')} className="block w-full text-left text-gray-800 hover:text-amber-600 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('menu')} className="block w-full text-left text-gray-800 hover:text-amber-600 transition-colors">
                Menu
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-gray-800 hover:text-amber-600 transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-gray-800 hover:text-amber-600 transition-colors">
                Gallery
              </button>
              <button onClick={() => scrollToSection('reviews')} className="block w-full text-left text-gray-800 hover:text-amber-600 transition-colors">
                Reviews
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-gray-800 hover:text-amber-600 transition-colors">
                Contact
              </button>
              <button className="w-full bg-amber-600 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition-colors">
                Reserve Table
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;