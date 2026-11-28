import React, { useState } from 'react';

export default function Navbar({ onOpenLogin, onOpenRegister }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Doctors', target: 'doctors' },
    { name: 'Specialties', target: 'services' },
    { name: 'How It Works', target: 'how-it-works' },
    { name: 'About', target: 'about' },
    { name: 'Contact', target: 'contact' },
  ];

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
    setIsOpen(false);
  };

  const handleLoginClick = () => {
    if (onOpenLogin) onOpenLogin();
    else window.location.hash = '#/login';
  };

  const handleRegisterClick = () => {
    if (onOpenRegister) onOpenRegister();
    else window.location.hash = '#/login';
  };

  return (
    <header className="sticky top-0 z-50 bg-[#f7f7f2]/95 backdrop-blur-none border-b border-[#d8ddd4]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'home')}
            className="flex items-center gap-2 select-none group"
            aria-label="MedXpert Home"
          >
            <div className="w-9 h-9 rounded-md bg-[#2f5148] flex items-center justify-center text-white font-black text-lg shadow-sm group-hover:bg-[#243f38] transition-colors">
              M
            </div>
            <span className="text-2xl font-black text-[#40534e] tracking-tight">
              Med<span className="text-[#a85e43] mx-0.5 text-lg font-black">X</span>pert
            </span>
          </a>

          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.target}`}
                onClick={(e) => handleScrollTo(e, link.target)}
                className="text-sm font-semibold text-[#526866] hover:text-[#0f766e] transition-colors duration-150 relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-[#0f766e] after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleLoginClick}
              className="text-sm font-semibold text-[#31504d] hover:text-[#2f5148] px-4 py-2 rounded-md hover:bg-[#edf1eb] border border-[#d1d8ce] hover:border-[#bdcbbf] transition-colors"
            >
              Login
            </button>

            <button
              onClick={handleRegisterClick}
              className="text-sm font-bold text-white bg-[#263f39] hover:bg-[#1d332e] px-5 py-2.5 rounded-md shadow-xs transition-colors"
            >
              Sign Up
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm font-bold text-white bg-[#a85e43] hover:bg-[#945139] px-5 py-2.5 rounded-md transition-colors"
            >
              Book Appointment
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={handleLoginClick}
              className="text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-md"
            >
              Login
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.target}`}
              onClick={(e) => handleScrollTo(e, link.target)}
              className="block px-3 py-2.5 rounded-md text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsOpen(false);
                handleLoginClick();
              }}
              className="w-full text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2.5 rounded-md hover:bg-slate-100 border border-slate-200 text-left"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                handleRegisterClick();
              }}
              className="w-full text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 px-4 py-2.5 rounded-md text-left"
            >
              Sign Up
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 px-4 py-2.5 rounded-md text-left"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}