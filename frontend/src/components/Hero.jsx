import React, { useState } from 'react';

export default function Hero({ onSearch }) {
  const [specialty, setSpecialty] = useState('');

  const specialtiesList = [
    'General Medicine',
    'Cardiology',
    'Radiology & Imaging',
    'Neurology',
    'Orthopedics',
    'Endocrinology',
    'Pediatrics',
    'Dental Care',
    'Dermatology',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ specialty, location: '' });
    }
    const element = document.getElementById('doctors');
    if (element) {
      const yOffset = -76;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  };

  const handleQuickSpecialty = (spec) => {
    setSpecialty(spec);
    if (onSearch) {
      onSearch({ specialty: spec, location: '' });
    }
    const element = document.getElementById('doctors');
    if (element) {
      const yOffset = -76;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  };

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -76;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  };

  return (
    <div id="home" className="bg-white pt-20 md:pt-28 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          
          <div className="lg:col-span-7 space-y-5">
            
            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
              Book a consultation · Video or in-clinic · Digital prescriptions
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight text-slate-950">
              Find a specialist <br />
              and book an appointment
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              Choose from 15+ specialties. See real availability. Book in 2 minutes. 
              Your prescription and records stay in your account.
            </p>

            <form onSubmit={handleSearch} className="pt-1 max-w-xl">
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col sm:flex-row items-stretch overflow-hidden">
                
                <div className="flex-1 w-full relative flex items-center px-4 py-3 border-r border-slate-200 sm:border-r">
                  <svg className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full bg-transparent text-slate-900 text-base font-medium focus:outline-none cursor-pointer appearance-none"
                  >
                    <option value="" className="text-slate-500">What kind of doctor do you need?</option>
                    {specialtiesList.map((item) => (
                      <option key={item} value={item} className="text-slate-900">{item}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-8 py-3.5 transition-colors duration-150 flex-shrink-0"
                >
                  Search
                </button>

              </div>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-400">Common searches:</span>
              {['Cardiology', 'Pediatrics', 'Orthopedics', 'Dermatology'].map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => handleQuickSpecialty(spec)}
                  className="text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md border border-slate-200 transition-colors duration-150"
                >
                  {spec}
                </button>
              ))}
            </div>

          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="aspect-[4/3] rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center p-6">
              <div className="text-center text-slate-500 max-w-sm">
                <svg className="w-16 h-16 mx-auto mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <p className="text-base font-medium text-slate-700">Doctor photos coming soon</p>
                <p className="text-sm text-slate-500 mt-1">We're adding verified profile photos for each specialist</p>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="pl-1">
            <p className="text-lg font-semibold text-slate-900">15+</p>
            <p className="text-sm text-slate-500 mt-0.5">Specialties available</p>
          </div>
          <div className="pl-1">
            <p className="text-lg font-semibold text-slate-900">2 min</p>
            <p className="text-sm text-slate-500 mt-0.5">Average booking time</p>
          </div>
          <div className="pl-1">
            <p className="text-lg font-semibold text-slate-900">Digital</p>
            <p className="text-sm text-slate-500 mt-0.5">Prescriptions & records</p>
          </div>
          <div className="pl-1">
            <p className="text-lg font-semibold text-slate-900">Verified</p>
            <p className="text-sm text-slate-500 mt-0.5">Board-certified doctors</p>
          </div>
        </div>

      </div>
    </div>
  );
}