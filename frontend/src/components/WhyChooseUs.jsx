import React from 'react';
import Icon from './Icon.jsx';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Verified Doctors Only',
      icon: 'shieldCheck',
      gradient: 'bg-[#0f766e]',
      desc: 'Every specialist is board-certified, license-verified by national councils, and continuously peer-reviewed.',
    },
    {
      title: 'Real-Time Availability',
      icon: 'clock',
      gradient: 'bg-[#14b8a6]',
      desc: 'View listed appointment slots and select the time that is available.',
    },
    {
      title: 'Your Records, Your Control',
      icon: 'records',
      gradient: 'bg-[#0d9488]',
      desc: 'Prescriptions, lab diagnostic reports, and visit notes are safely stored in your encrypted cloud account.',
    },
    {
      title: '100% Transparent Pricing',
      icon: 'lock',
      gradient: 'bg-[#0f766e]',
      desc: 'Clear upfront consultation fees before booking. No surprise clinic fees or hidden platform add-ons.',
    },
    {
      title: 'Video or In-Clinic Care',
      icon: 'doctor',
      gradient: 'bg-[#0d9488]',
      desc: 'Consult a listed specialist from home or visit the clinic in person when that option is available.',
    },
    {
      title: 'Emergency Guidance',
      icon: 'bell',
      gradient: 'bg-[#14b8a6]',
      desc: 'Clear guidance for urgent situations and direct instructions to contact local emergency services.',
    },
  ];

  return (
    <section className="py-20 bg-[#f2f8f8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            The MedXpert Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Why Patients Trust MedXpert
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Empathetic healthcare backed by modern digital precision and world-class doctors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="bg-white border border-slate-200/90 hover:border-sky-300 rounded-2xl p-6 shadow-xs hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-200 group transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div className={`w-12 h-12 rounded-md ${reason.gradient} text-white flex items-center justify-center text-xl shadow-sm flex-shrink-0`}>
                  <Icon name={reason.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {reason.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {reason.desc}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
