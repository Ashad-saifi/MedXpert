import React from 'react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Verified Doctors Only',
      desc: 'Every specialist is board-certified, license-verified, and regularly reviewed. No exceptions.',
    },
    {
      title: 'Real Availability',
      desc: 'See actual open slots. Book in 2 minutes. No "we\'ll call you back" runaround.',
    },
    {
      title: 'Your Records, Your Control',
      desc: 'Prescriptions, lab results, visit notes — all in your account. Access anytime, share with any provider.',
    },
    {
      title: 'Transparent Pricing',
      desc: 'Consultation fee shown before you book. No hidden charges. Pay online or at the clinic.',
    },
    {
      title: 'Video or In-Clinic',
      desc: 'Same doctor, same quality, your choice. Switch between modes for follow-ups.',
    },
    {
      title: '24/7 Emergency Support',
      desc: 'Ambulance dispatch, ER coordination, on-call physicians. One number: +91 1800 234 5678',
    },
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Why Patients Choose MedXpert
          </h2>
          <p className="text-slate-600">
            We focus on the basics done right. No gimmicks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-300 transition-colors duration-150"
            >
              <h3 className="font-semibold text-slate-900 mb-2">{reason.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{reason.desc}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}