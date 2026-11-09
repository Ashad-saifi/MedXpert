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
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'home')}
            className="flex items-center gap-2 select-none"
            aria-label="MedXpert Home"
          >
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              Med<span className="text-slate-600">X</span>pert
            </span>
          </a>

          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.target}`}
                onClick={(e) => handleScrollTo(e, link.target)}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleLoginClick}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4 py-2 rounded-md hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              Login
            </button>

            <button
              onClick={handleRegisterClick}
              className="text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 px-5 py-2 rounded-md transition-colors"
            >
              Sign Up
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-md transition-colors"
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