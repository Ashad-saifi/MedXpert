import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function Hero({ onSearch }) {
  const [specialty, setSpecialty] = useState('');

  const specialties = [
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

  const handleSearch = (event) => {
    event.preventDefault();
    if (onSearch) onSearch({ specialty, location: '' });
    document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickSpecialty = (name) => {
    setSpecialty(name);
    if (onSearch) onSearch({ specialty: name, location: '' });
    document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="bg-[#edf1e8] border-b border-[#d6ddd2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-[#526d63] mb-5">
              Medical appointments, in person or by video
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] font-bold tracking-tight text-[#23352f] max-w-3xl">
              Find a specialist and book an appointment
            </h1>

            <p className="mt-6 text-lg leading-8 text-[#5d6965] max-w-2xl">
              Search verified specialties, review available appointment options, and choose a consultation format that works for you.
            </p>

            <form onSubmit={handleSearch} className="mt-8 max-w-2xl">
              <div className="bg-white border border-[#ccd6ce] rounded-lg p-2 flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center px-3">
                  <Icon name="search" className="w-5 h-5 text-[#527266] mr-3 flex-shrink-0" />
                  <label className="sr-only" htmlFor="hero-specialty">Specialty</label>
                  <select
                    id="hero-specialty"
                    value={specialty}
                    onChange={(event) => setSpecialty(event.target.value)}
                    className="w-full py-3 bg-transparent text-[#23352f] font-semibold focus:outline-none"
                  >
                    <option value="">Select a specialty</option>
                    {specialties.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="sm:w-auto bg-[#2f5148] hover:bg-[#243f38] text-white text-sm font-bold px-6 py-3 rounded-md transition-colors flex items-center justify-center gap-2"
                >
                  <span>Search doctors</span>
                  <Icon name="search" className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#77827e] mr-1">Popular specialties</span>
              {['Cardiology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'Neurology'].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleQuickSpecialty(name)}
                  className="px-3 py-2 rounded-md border border-[#cfd7d1] bg-white text-sm font-semibold text-[#40534e] hover:border-[#789087] hover:text-[#405e56] transition-colors"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#d2d9d2] rounded-lg bg-[#fbfcf8] p-6">
              <div className="border-b border-[#e3e7e1] pb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#78847f]">Consultation options</p>
                <h2 className="mt-2 text-xl font-bold text-[#23352f]">Choose the care format that fits</h2>
              </div>

              <div className="divide-y divide-[#e8ebe6]">
                <div className="py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md border border-[#cad7d0] bg-[#edf2ed] text-[#527266] flex items-center justify-center flex-shrink-0">
                    <Icon name="calendar" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#23352f]">In-clinic visit</h3>
                    <p className="mt-1 text-sm leading-6 text-[#69756f]">View an available time and book with the listed specialist.</p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md border border-[#d9cfc5] bg-[#f4eee8] text-[#9a664d] flex items-center justify-center flex-shrink-0">
                    <Icon name="phone" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#23352f]">Video consultation</h3>
                    <p className="mt-1 text-sm leading-6 text-[#69756f]">Consult remotely when the doctor offers this option.</p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md border border-[#cad7d0] bg-[#edf2ed] text-[#527266] flex items-center justify-center flex-shrink-0">
                    <Icon name="records" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#23352f]">Digital records</h3>
                    <p className="mt-1 text-sm leading-6 text-[#69756f]">Keep appointments, prescriptions, and relevant records in one account.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
