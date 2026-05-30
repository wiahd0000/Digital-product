import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
  activeSection: string;
}

export default function Navbar({ onOpenAdmin, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Photoshoot Design', id: 'photoshoot-order' },
    { name: 'eBooks', id: 'ebooks' },
    { name: 'Website Service', id: 'website-service' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 text-left focus:outline-none"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-amber-500 via-orange-600 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-md transition-transform duration-300 hover:scale-105">
              T
            </div>
            <div>
              <span className="font-sans font-bold text-lg text-white tracking-widest block uppercase leading-none">
                Thomas
              </span>
              <span className="font-mono text-[10px] text-amber-500 tracking-wider uppercase block">
                Creative Studio
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`font-sans text-sm font-medium transition-colors duration-200 focus:outline-none relative py-1 ${
                  activeSection === item.id
                    ? 'text-amber-500 font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-amber-500 to-orange-600 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button
              id="admin-dashboard-trigger"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-neutral-400 hover:text-white border border-neutral-800 rounded-lg bg-neutral-950/60 transition-all duration-200"
              title="Studio Portal (Submissions & Catalog Manager)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>Studio Portal</span>
            </button>
            <a
              id="header-cta-whatsapp"
              href="https://wa.me/231772515050?text=Hello%20Thomas%20Creative%20Studio!%20I%20would%20like%20to%20inquire%20about%20your%20services."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg hover:shadow-orange-950/30 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Consult Free
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              id="mobile-admin-dashboard-trigger"
              onClick={onOpenAdmin}
              className="p-2 text-neutral-400 hover:text-white border border-neutral-800 rounded-lg bg-neutral-950/60"
            >
              <ShieldCheck className="w-4 h-4 text-amber-500" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-neutral-900 border-b border-neutral-800 px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-amber-950/30 text-amber-400 border-l-2 border-amber-500 pl-2.5'
                  : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
              }`}
            >
              {item.name}
            </button>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button
              id="mobile-admin-dashboard-btn"
              onClick={() => {
                setIsOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center justify-center gap-1.5 w-full py-2.5 px-4 text-sm text-neutral-300 border border-neutral-800 rounded-lg bg-neutral-950/60"
            >
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              Manage Orders & Catalog
            </button>
            <a
              id="mobile-nav-whatsapp"
              href="https://wa.me/231772515050?text=Hello%20Thomas%20Creative%20Studio!%20I%20would%20like%20to%20inquire%20about%20your%2520services."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md"
            >
              <span>Chat with us on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
