import React from 'react';

export default function PrivacyPolicy() {
  const lastUpdated = 'October 23, 2026';

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-slate-900 text-white py-12">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-300 text-lg">
            Last updated: {lastUpdated}
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 space-y-12">
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We collect information you provide directly when you create an account, book an appointment, or contact us. This includes:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Name, email address, phone number</li>
            <li>Medical history and symptoms you share for consultations</li>
            <li>Payment information for appointment bookings</li>
            <li>Communication records with our medical staff</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We use your information to:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Schedule and manage your medical appointments</li>
            <li>Provide telemedicine consultations and digital prescriptions</li>
            <li>Maintain your electronic health records securely</li>
            <li>Process payments for consultations</li>
            <li>Send appointment reminders and follow-up communications</li>
            <li>Comply with legal and regulatory requirements</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">3. Information Sharing</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We do not sell your personal information. We share data only with:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Your assigned healthcare providers for treatment purposes</li>
            <li>Payment processors to complete transactions</li>
            <li>Legal authorities when required by law</li>
            <li>Third-party service providers under strict confidentiality agreements</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">4. Data Security</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We implement appropriate technical and organizational measures to protect your data:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>256-bit SSL encryption for all data transmission</li>
            <li>Encrypted storage for medical records and personal data</li>
            <li>Role-based access controls for medical staff</li>
            <li>Regular security audits and vulnerability assessments</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">5. Your Rights</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            You have the right to:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Access your personal data and medical records</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your account and associated data</li>
            <li>Object to or restrict certain data processing</li>
            <li>Data portability - receive your data in a structured format</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            To exercise these rights, contact us at privacy@medxpert.com
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">6. Data Retention</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We retain your medical records for the period required by applicable healthcare regulations (typically 7-10 years after last consultation). Account data is retained while your account is active and for 2 years after account closure for legal compliance.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">7. Cookies and Tracking</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We use essential cookies for session management and security. We do not use advertising cookies or third-party tracking for marketing purposes. Analytics cookies are used only with your consent to improve platform functionality.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">8. Children's Privacy</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Our services are not directed to children under 13. Parents or guardians can create accounts for minors under their supervision. We do not knowingly collect data from children without parental consent.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">9. Changes to This Policy</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We may update this policy to reflect changes in our practices or legal requirements. Material changes will be communicated via email or platform notification. Continued use after changes constitutes acceptance.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">10. Contact Us</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            For questions about this Privacy Policy or your data:
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
            <li>Email: privacy@medxpert.com</li>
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