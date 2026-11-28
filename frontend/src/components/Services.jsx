import React from 'react';
import Icon from './Icon.jsx';

export default function Services() {
  const servicesList = [
    {
      title: 'Cardiology',
      icon: 'heart',
      gradient: 'bg-[#405e56]',
      badge: 'bg-rose-50 text-rose-700 border-rose-200',
      desc: 'Heart conditions, coronary blockages, arrhythmias, and comprehensive cardiac screening.',
    },
    {
      title: 'Radiology & Imaging',
      icon: 'records',
      gradient: 'bg-[#667b75]',
      badge: 'bg-sky-50 text-sky-700 border-sky-200',
      desc: 'High-res Digital X-Rays, 128-slice CT scans, 3T MRI, and precision ultrasound diagnoses.',
    },
    {
      title: 'Neurology',
      icon: 'brain',
      gradient: 'bg-[#667b75]',
      badge: 'bg-slate-50 text-slate-700 border-slate-200',
      desc: 'Complex neurological disorders, spine injuries, epilepsy management, and stroke response.',
    },
    {
      title: 'Dental Care',
      icon: 'sparkle',
      gradient: 'bg-[#405e56]',
      badge: 'bg-teal-50 text-teal-700 border-teal-200',
      desc: 'Painless dental surgery, root canals, cosmetic orthodontics, and routine clinical hygiene.',
    },
    {
      title: 'ICU (Intensive Care)',
      icon: 'shield',
      gradient: 'bg-[#405e56]',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      desc: 'Hemodynamic monitoring, ventilator support, and bedside critical care.',
    },
    {
      title: 'Emergency Medicine',
      icon: 'bell',
      gradient: 'bg-[#9a664d]',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      desc: 'Immediate trauma response, instant clinical triage, advanced life support, and rapid resuscitation.',
    },
    {
      title: 'Orthopedics',
      icon: 'bone',
      gradient: 'bg-[#667b75]',
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      desc: 'Bone fracture repair, robotic joint replacements, sports injuries, and reconstructive surgery.',
    },
    {
      title: 'Pediatrics',
      icon: 'users',
      gradient: 'bg-[#405e56]',
      badge: 'bg-pink-50 text-pink-700 border-pink-200',
      desc: 'Comprehensive child healthcare, immunization tracking, growth milestones, and pediatric care.',
    },
    {
      title: 'Dermatology',
      icon: 'sparkle',
      gradient: 'bg-[#667b75]',
      badge: 'bg-slate-50 text-slate-700 border-slate-200',
      desc: 'Clinical skin therapy, chronic allergy diagnosis, cosmetic dermatology, and dermato-surgery.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-[#f7f8f4] border-y border-[#e1e5dc] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            Center of Clinical Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Specialized Medical Departments
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Every department is led by experienced, board-certified super-specialists.
            Book a consultation directly with the listed specialist.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => (
            <article
              key={service.title}
              className="bg-white border border-slate-200/90 hover:border-sky-300 rounded-2xl p-6 shadow-xs hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-200 group transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-md ${service.gradient} text-white flex items-center justify-center text-xl shadow-sm`}>
                  <Icon name={service.icon} className="w-6 h-6" />
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${service.badge}`}>
                  Verified Staff
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {service.desc}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
