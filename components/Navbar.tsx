
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const navItems = [
    { name: 'Inicio', href: '#inicio', id: 'inicio' },
    { name: 'Oposiciones', href: '#oposiciones', id: 'oposiciones' },
    { name: 'Metodología', href: '#metodo', id: 'metodo' },
    { name: 'Actualidad', href: '#actualidad', id: 'actualidad' },
    { name: 'Calendario', href: '#calendario', id: 'calendario' },
    { name: 'Contacto', href: '#contacto', id: 'contacto' }
  ];

  useEffect(() => {
    // Manejo del fondo del navbar
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    // Configuración de ScrollSpy con IntersectionObserver
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -30% 0px', // Mayor precisión en la detección central
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observar cada sección que tenga un ID correspondiente a navItems
    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || mobileMenuOpen ? 'bg-white py-4 shadow-lg' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-3 group">
          <div className={`w-8 h-8 rounded-sm transition-all duration-500 transform group-hover:rotate-45 ${scrolled || mobileMenuOpen ? 'bg-aro-navy' : 'bg-white'}`}></div>
          <a href="#inicio" className={`text-xl font-serif font-bold tracking-tight transition-colors duration-500 ${scrolled || mobileMenuOpen ? 'text-aro-navy' : 'text-white'}`}>
            ARO<span className="text-aro-gold italic">POSICIONES</span>
          </a>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a 
                key={item.name} 
                href={item.href} 
                className={`relative text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.2em] lg:tracking-[0.3em] transition-all duration-300 py-2 
                  ${isActive 
                    ? 'text-aro-gold scale-110' 
                    : (scrolled ? 'text-aro-navy/60 hover:text-aro-navy' : 'text-white/60 hover:text-white')
                  }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-aro-gold transition-all duration-500 ${isActive ? 'w-full opacity-100' : 'w-0 opacity-0'}`}></span>
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2 bg-aro-navy' : (scrolled ? 'bg-aro-navy' : 'bg-white')}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : (scrolled ? 'bg-aro-navy' : 'bg-white')}`}></div>
          <div className={`w-6 h-0.5 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2 bg-aro-navy' : (scrolled ? 'bg-aro-navy' : 'bg-white')}`}></div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 transition-all duration-500 ease-in-out overflow-hidden ${mobileMenuOpen ? 'max-h-screen opacity-100 shadow-xl' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col p-8 space-y-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a 
                key={item.name} 
                href={item.href} 
                onClick={handleNavClick}
                className={`text-[10px] font-bold uppercase tracking-[0.4em] transition-colors duration-300 flex items-center justify-between ${isActive ? 'text-aro-gold' : 'text-aro-navy'}`}
              >
                {item.name}
                {isActive && <div className="w-1.5 h-1.5 bg-aro-gold rounded-full"></div>}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
