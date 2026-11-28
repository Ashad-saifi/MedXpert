import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Why MedXpert Exists
            </h2>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              Booking a doctor shouldn't be hard. We built this because we were tired of:
            </p>
            <ul className="space-y-2 text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">→</span>
                Calling clinics that don't answer
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">→</span>
                Losing paper prescriptions
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">→</span>
                Not knowing which doctor to see
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">→</span>
                Waiting weeks for a 10-minute appointment
              </li>
            </ul>
            <p className="text-slate-600 leading-relaxed pt-2">
              Every doctor on MedXpert is verified. Every appointment is real. 
              Your health data stays yours.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">What We Offer</h3>
            <dl className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <dt className="font-medium text-slate-900 w-32 flex-shrink-0">Verified doctors</dt>
                <dd>Board-certified, license checked, regularly reviewed</dd>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <dt className="font-medium text-slate-900 w-32 flex-shrink-0">Video & in-clinic</dt>
                <dd>Choose what works for you. Same price.</dd>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <dt className="font-medium text-slate-900 w-32 flex-shrink-0">Digital prescriptions</dt>
                <dd>Sent to your phone. Valid at any pharmacy.</dd>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <dt className="font-medium text-slate-900 w-32 flex-shrink-0">Health records</dt>
                <dd>Notes, lab results, and history in one place.</dd>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <dt className="font-medium text-slate-900 w-32 flex-shrink-0">Transparent pricing</dt>
                <dd>Fee shown before you book. No surprises.</dd>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <dt className="font-medium text-slate-900 w-32 flex-shrink-0">Emergency guidance</dt>
                <dd>For emergencies, contact local emergency services.</dd>
              </div>
            </dl>
          </div>

        </div>

      </div>
    </section>
  );
}