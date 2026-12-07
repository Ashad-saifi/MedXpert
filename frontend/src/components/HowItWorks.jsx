import React from 'react';
import Icon from './Icon.jsx';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Find Specialist',
      gradient: 'bg-[#0f766e]',
      icon: 'search',
      desc: 'Pick your required medical specialty or search by symptoms. Filter by live video availability or clinic visit.',
    },
    {
      number: '02',
      title: 'Select Slot',
      gradient: 'bg-[#0d9488]',
      icon: 'calendar',
      desc: 'Check open slots on the calendar and reserve the time you prefer.',
    },
    {
      number: '03',
      title: 'Consult Doctor',
      gradient: 'bg-[#0d9488]',
      icon: 'doctor',
      desc: 'Join the HD encrypted video consultation or walk in to the clinic. Discuss symptoms and receive expert medical care.',
    },
    {
      number: '04',
      title: 'Digital Rx & Care',
      gradient: 'bg-[#14b8a6]',
      icon: 'pill',
      desc: 'Receive digital verifiable prescriptions instantly in your account, along with follow-up reminders and lab requisitions.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            Seamless Patient Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            How MedXpert Works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Fast, digital, and completely hassle-free medical consultations in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-slate-200/90 hover:border-sky-300 rounded-2xl p-6 shadow-xs hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-200 group transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-md ${step.gradient} text-white font-black text-lg flex items-center justify-center shadow-sm`}>
                  <Icon name={step.icon} className="w-6 h-6" />
                </div>
                <span className="text-xs font-black text-slate-400 group-hover:text-sky-600 transition-colors">
                  STEP {step.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
