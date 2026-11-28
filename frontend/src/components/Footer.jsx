import React from 'react';

export default function Footer() {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pb-8 border-b border-slate-200">
          
          <div className="space-y-3">
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Med<span className="text-slate-600">X</span>pert
            </span>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
              Book appointments with verified specialists. Video or in-clinic. 
              Digital prescriptions and health records included.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#doctors" onClick={(e) => handleScrollTo(e, 'doctors')} className="hover:text-slate-900">Find a Doctor</a></li>
              <li><a href="#services" onClick={(e) => handleScrollTo(e, 'services')} className="hover:text-slate-900">Specialties</a></li>
              <li><a href="#how-it-works" onClick={(e) => handleScrollTo(e, 'how-it-works')} className="hover:text-slate-900">How It Works</a></li>
              <li><a href="#about" onClick={(e) => handleScrollTo(e, 'about')} className="hover:text-slate-900">About</a></li>
              <li><a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="hover:text-slate-900">Contact</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Legal</h4>
            <div className="space-y-1">
              <a href="#privacy" className="block text-sm text-slate-600 hover:text-slate-900">Privacy Policy</a>
              <a href="#terms" className="block text-sm text-slate-600 hover:text-slate-900">Terms and Conditions</a>
              <p className="text-xs text-slate-500 pt-2">For a medical emergency, contact local emergency services.</p>
            </div>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-6 text-xs text-slate-500 space-y-3 sm:space-y-0">
          <p>© {new Date().getFullYear()} MedXpert. All rights reserved.</p>
          <div className="flex space-x-6">
          </div>
        </div>

      </div>
    </footer>
  );
}