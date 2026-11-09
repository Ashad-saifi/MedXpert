import React, { useState, useEffect } from 'react';

export default function Contact({ selectedDoctor, onOpenPayment }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: 'General Medicine',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedDoctor) {
      setFormData((prev) => ({
        ...prev,
        specialty: selectedDoctor.specialty || prev.specialty,
        message: `I would like to book a consultation with ${selectedDoctor.name} (${selectedDoctor.specialty}).`,
      }));
    }
  }, [selectedDoctor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in Name, Email, and Phone number.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to submit request');
      }
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', specialty: 'General Medicine', message: '' });
      }, 4000);
    } catch (err) {
      alert(err.message || 'Something went wrong. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Contact & Booking
          </h2>
          <p className="text-slate-600">
            Questions? Ready to book? Fill out the form or call us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-6">
            <h3 className="font-semibold text-slate-900">MedXpert Delhi</h3>
            <address className="text-slate-600 text-sm not-italic leading-relaxed space-y-3">
              <div>
                <p className="font-medium text-slate-900">Address</p>
                <p>45 Medical Center Avenue, Sector 12, Delhi, 110001</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Phone</p>
                <p>Emergency: +91 1800 234 5678</p>
                <p>General: +91 011 2345 6789</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Email</p>
                <p>support@medxpert.com</p>
                <p>appointments@medxpert.com</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Hours</p>
                <p>Mon–Sat: 8am–8pm</p>
                <p>Sun: 10am–4pm</p>
                <p>Emergency: 24/7</p>
              </div>
            </address>
          </div>

          <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-5">
              {selectedDoctor ? `Book with ${selectedDoctor.name}` : 'Request a Callback'}
            </h3>

            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <svg className="w-12 h-12 mx-auto text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <h4 className="text-lg font-semibold text-slate-900">Request Sent</h4>
                <p className="text-slate-600 text-sm">
                  Thank you, <strong>{formData.name}</strong>. We'll call you at <strong>{formData.phone}</strong> within 30 minutes to confirm your slot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="yourname@email.com"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="specialty" className="block text-sm font-medium text-slate-700 mb-1">Specialty</label>
                  <select
                    id="specialty"
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent appearance-none bg-white"
                  >
                    <option>General Medicine</option>
                    <option>Cardiology</option>
                    <option>Radiology</option>
                    <option>Neurology</option>
                    <option>Dental Care</option>
                    <option>ICU Care</option>
                    <option>Orthopedics</option>
                    <option>Pediatrics</option>
                    <option>Dermatology</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Symptoms or Notes (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your symptoms..."
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!formData.name || !formData.email || !formData.phone) {
                        alert('Please enter Name, Email, and Phone number first to proceed to payment.');
                        return;
                      }
                      if (onOpenPayment) onOpenPayment(formData, selectedDoctor);
                    }}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm py-2.5 rounded-md transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span>Pay & Confirm Online</span>
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold text-sm py-2.5 rounded-md transition-colors"
                  >
                    {loading ? 'Submitting...' : 'Request Callback'}
                  </button>

                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}