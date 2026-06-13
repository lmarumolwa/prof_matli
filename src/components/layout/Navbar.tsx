import React, { useState, useEffect } from 'react';
import { Menu, X, Share2 } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-20 border-b flex items-center bg-white ${
      isScrolled ? 'border-slate-200 shadow-sm' : 'border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center w-full">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-sm text-white font-bold text-xl">
            WM
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight leading-none uppercase text-slate-900">
              Professor Walter Matli
            </h1>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest leading-none mt-1">
              Information Systems & 4IR Strategy
            </p>
          </div>
        </div>

        {/* Global Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {['The Hub', 'Research Pillars', 'Publications', 'Collaboration'].map((item, idx) => (
            <a 
              key={item}
              href={item === 'The Hub' ? '#' : `#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                idx === 0 ? 'text-blue-600 border-b-2 border-blue-600 py-1' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item}
            </a>
          ))}
          <button className="bg-slate-900 text-white text-[10px] font-bold px-6 py-2.5 uppercase tracking-widest rounded-full hover:bg-blue-700 transition-all ml-4">
            Get in Touch
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {['Research', 'Valorization', 'Publications', 'Collaboration'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xl font-serif text-gray-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
