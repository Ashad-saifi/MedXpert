import React from 'react';

export default function Services() {
  const servicesList = [
    {
      title: 'Cardiology',
      desc: 'Heart conditions, coronary blockages, arrhythmias, and cardiac screening.',
    },
    {
      title: 'Radiology',
      desc: 'Digital X-Rays, CT scans, MRI, and ultrasound diagnoses.',
    },
    {
      title: 'Neurology',
      desc: 'Neurological disorders, spine injuries, epilepsy, stroke response.',
    },
    {
      title: 'Dental Care',
      desc: 'Dental surgery, root canals, orthodontics, and routine hygiene.',
    },
    {
      title: 'ICU (Intensive Care)',
      desc: 'Critical monitoring, ventilator support, bedside nursing 24/7.',
    },
    {
      title: 'Emergency',
      desc: 'Trauma medicine, instant triage, immediate resuscitation.',
    },
    {
      title: 'Orthopedics',
      desc: 'Bone fractures, joint replacements, sports medicine, reconstructive surgery.',
    },
    {
      title: 'Pediatrics',
      desc: 'Child healthcare, vaccinations, growth monitoring, pediatric surgery.',
    },
    {
      title: 'Dermatology',
      desc: 'Skin conditions, allergies, cosmetic dermatology, skin cancer screening.',
    },
  ];

  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Medical Specialties
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Each department is staffed by board-certified specialists. 
            Book directly through your account.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {servicesList.map((service) => (
            <article
              key={service.title}
              className="bg-slate-50 border border-slate-200 rounded-lg p-5 hover:border-slate-300 hover:bg-white transition-colors duration-150"
            >
              <h3 className="font-semibold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}