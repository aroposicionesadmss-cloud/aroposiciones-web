
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '#inicio' }
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled || mobileMenuOpen ? 'bg-white py-4 shadow-md' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className={`w-8 h-8 rounded-sm transition-colors duration-700 ${scrolled || mobileMenuOpen ? 'bg-aro-navy' : 'bg-white'}`}></div>
          <a href="#inicio" className={`text-xl font-serif font-bold tracking-tight ${scrolled || mobileMenuOpen ? 'text-aro-navy' : 'text-white'}`}>
            ARO<span className="text-aro-gold italic">POSICIONES</span>
          </a>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className={`text-[10px] font-bold uppercase tracking-[0.4em] transition-colors ${scrolled ? 'text-aro-navy/70 hover:text-aro-gold' : 'text-white/70 hover:text-white'}`}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2 bg-aro-navy' : (scrolled ? 'bg-aro-navy' : 'bg-white')}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${mobileMenuOpen ? 'opacity-0' : (scrolled ? 'bg-aro-navy' : 'bg-white')}`}></div>
          <div className={`w-6 h-0.5 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2 bg-aro-navy' : (scrolled ? 'bg-aro-navy' : 'bg-white')}`}></div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 right-0 border-t border-slate-100 animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col p-6 space-y-4">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                onClick={handleNavClick}
                className="text-[10px] font-bold text-aro-navy uppercase tracking-[0.4em] py-2 border-b border-slate-50"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
