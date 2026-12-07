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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#dce7ea]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'home')}
            className="flex items-center gap-2 select-none group"
            aria-label="MedXpert Home"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0f766e] flex items-center justify-center text-white font-black text-lg shadow-sm group-hover:bg-[#115e59] transition-colors">
              M
            </div>
            <span className="text-2xl font-black text-[#17343a] tracking-tight">
              Med<span className="text-[#0f766e] mx-0.5 text-lg font-black">X</span>pert
            </span>
          </a>

          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.target}`}
                onClick={(e) => handleScrollTo(e, link.target)}
                className="text-sm font-semibold text-[#526a70] hover:text-[#0f766e] transition-colors duration-150 relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-[#0f766e] after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleLoginClick}
              className="text-sm font-semibold text-[#315a5d] hover:text-[#0f766e] px-4 py-2 rounded-lg hover:bg-[#f0f8f7] border border-[#d5e5e6] hover:border-[#a7d8d0] transition-colors"
            >
              Login
            </button>

            <button
              onClick={handleRegisterClick}
              className="soft-orange-button text-sm font-bold bg-[#0f766e] hover:bg-[#115e59] px-5 py-2.5 rounded-lg shadow-sm transition-colors"
            >
              Sign Up
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm font-bold text-white bg-[#0d9488] hover:bg-[#0f766e] px-5 py-2.5 rounded-lg transition-colors"
            >
              Book Appointment
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={handleLoginClick}
              className="text-sm font-semibold text-white bg-[#0f766e] hover:bg-[#115e59] px-4 py-2 rounded-lg"
            >
              Login
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-[#0f766e] hover:bg-[#edf7f6]"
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
        <div className="md:hidden bg-white border-t border-[#dce7ea] px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.target}`}
              onClick={(e) => handleScrollTo(e, link.target)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0f766e] hover:bg-[#edf7f6]"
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
              className="w-full text-sm font-medium text-slate-600 hover:text-[#0f766e] px-3 py-2.5 rounded-lg hover:bg-[#edf7f6] border border-[#dce7ea] text-left"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                handleRegisterClick();
              }}
              className="soft-orange-button w-full text-sm font-semibold bg-[#0f766e] hover:bg-[#115e59] px-4 py-2.5 rounded-lg text-left"
            >
              Sign Up
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full text-sm font-semibold text-white bg-[#0d9488] hover:bg-[#0f766e] px-4 py-2.5 rounded-lg text-left"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}