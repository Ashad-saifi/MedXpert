import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Search',
      desc: 'Pick a specialty or search by name. Filter by location or video-only.',
    },
    {
      number: 2,
      title: 'Choose a time',
      desc: 'See real availability. Pick a slot that works for you — video or in-clinic.',
    },
    {
      number: 3,
      title: 'Consult',
      desc: 'Join the video call or visit the clinic. Discuss symptoms, get a diagnosis.',
    },
    {
      number: 4,
      title: 'Prescription & records',
      desc: 'Digital prescription sent instantly. Notes and reports saved to your account.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            How It Works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Four steps. No waiting rooms. No paperwork.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-slate-200 rounded-lg p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 font-bold text-lg flex items-center justify-center flex-shrink-0">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}