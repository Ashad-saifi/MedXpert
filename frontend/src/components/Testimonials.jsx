import React from 'react';

const StarIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold tracking-widest text-blue-600 uppercase">
            Patient Feedback
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Patients Across Delhi NCR
          </h3>
          <div className="h-1 w-16 bg-blue-600 mx-auto rounded" />
          <p className="text-lg text-slate-600">
            We are building a community of verified patient experiences. Reviews from real patients will appear here after their consultations.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-12 text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon key={i} className="text-yellow-400" />
            ))}
          </div>
          <p className="text-slate-600 text-lg mb-6">
            Patient reviews and ratings are collected after completed consultations
            and verified through our appointment system.
          </p>
          <div className="text-sm text-slate-500 space-y-1">
            <p>Reviews are published only after patient consent</p>
            <p>Ratings reflect verified appointment completion</p>
          </div>
        </div>

      </div>
    </section>
  );
}