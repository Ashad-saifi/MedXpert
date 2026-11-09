import React from 'react';

export default function TermsConditions() {
  const lastUpdated = 'October 23, 2026';

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-slate-900 text-white py-12">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Terms and Conditions
          </h1>
          <p className="text-slate-300 text-lg">
            Last updated: {lastUpdated}
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 space-y-12">
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            By accessing and using the MedXpert platform ("Platform"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree, do not use the Platform.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">2. Services Description</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MedXpert provides a digital healthcare platform that enables:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Search and discovery of verified medical specialists</li>
            <li>Online appointment booking for video and in-clinic consultations</li>
            <li>Telemedicine consultations via secure video calls</li>
            <li>Digital prescriptions and electronic health record management</li>
            <li>Secure payment processing for medical services</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            The Platform is a technology intermediary. Medical services are provided by independent licensed healthcare professionals. MedXpert is not a healthcare provider and does not practice medicine.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">3. User Accounts</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            To use certain features, you must create an account. You agree to:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Provide accurate, current, and complete information</li>
            <li>Maintain the security of your login credentials</li>
            <li>Notify us immediately of any unauthorized access</li>
            <li>Accept responsibility for all activities under your account</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            We reserve the right to suspend or terminate accounts that violate these Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">4. Appointments and Consultations</h2>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Appointments are subject to doctor availability and confirmation</li>
            <li>Cancellations require at least 2 hours notice for refund eligibility</li>
            <li>No-shows may incur a fee equal to the consultation charge</li>
            <li>Video consultations require stable internet and compatible device</li>
            <li>Prescriptions are issued at the doctor's clinical discretion</li>
            <li>Emergency situations: call local emergency services (112/108 in India)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">5. Payments and Refunds</h2>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Consultation fees are displayed before booking</li>
            <li>Payments are processed through secure, PCI-DSS compliant gateways</li>
            <li>Full refund if doctor is unavailable or consultation cancelled by provider</li>
            <li>Partial refund (50%) for cancellations 2+ hours before appointment</li>
            <li>No refund for no-shows or cancellations within 2 hours</li>
            <li>Refunds processed within 5-7 business days to original payment method</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">6. Medical Disclaimer</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>Important:</strong> The Platform and its content are for informational purposes only and do not constitute medical advice. The Platform is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified healthcare provider with any medical questions. In a medical emergency, contact emergency services immediately.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">7. Intellectual Property</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            All content, features, and functionality of the Platform (excluding user-provided content) are owned by MedXpert and protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without written permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">8. User Conduct</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            You agree not to:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Use the Platform for illegal or unauthorized purposes</li>
            <li>Impersonate any person or misrepresent your identity</li>
            <li>Interfere with Platform security or accessibility</li>
            <li>Harass, abuse, or threaten healthcare providers or staff</li>
            <li>Share login credentials or allow unauthorized account access</li>
            <li>Attempt to reverse engineer or extract source code</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">9. Limitation of Liability</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            To the maximum extent permitted by law:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>MedXpert is not liable for clinical decisions by healthcare providers</li>
            <li>We do not guarantee specific medical outcomes</li>
            <li>Platform availability is provided "as is" without warranties</li>
            <li>Maximum liability limited to fees paid in the preceding 12 months</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">10. Indemnification</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            You agree to indemnify and hold MedXpert harmless from claims, damages, and expenses arising from your use of the Platform, violation of these Terms, or infringement of third-party rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">11. Termination</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We may terminate or suspend your access immediately for breach of these Terms. Upon termination, your right to use the Platform ceases. Provisions that should survive termination (liability, indemnification, intellectual property) will remain in effect.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">12. Governing Law</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            These Terms are governed by the laws of India. Disputes will be resolved in the courts of Delhi, India.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">13. Changes to Terms</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We may modify these Terms at any time. Material changes will be posted on the Platform with a revised "Last updated" date. Continued use constitutes acceptance of modified Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">14. Contact Us</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            For questions about these Terms:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Email: legal@medxpert.com</li>
            <li>Phone: +91 011 2345 6789</li>
            <li>Address: 45 Medical Center Avenue, Sector 12, Delhi, India - 110001</li>
          </ul>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm">
          <p>&copy; 2026 MedXpert Hospital Group. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}