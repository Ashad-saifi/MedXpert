import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Doctors from '../components/Doctors.jsx';
import Services from '../components/Services.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import About from '../components/About.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import PaymentGatewayModal from '../components/PaymentGatewayModal.jsx';

/**
 * LandingPage component
 * Primary desktop healthcare landing experience:
 * - Dark high-contrast header & hero matching reference design
 * - Live specialist discovery & interactive search filtering
 * - How It Works 4-step workflow
 * - Full specialties directory & verified medical staff
 * - Unified contact & appointment booking form with instant Payment Gateway
 * - Patient and Doctor portal access
 */
export default function LandingPage() {
  const [searchFilters, setSearchFilters] = useState({ specialty: '', location: '' });
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  // Payment Gateway Modal State
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [paymentDoctor, setPaymentDoctor] = useState(null);
  const [paymentAppointmentData, setPaymentAppointmentData] = useState(null);

  const handleHeroSearch = ({ specialty, location }) => {
    setSearchFilters({ specialty, location });
  };

  const handleClearFilters = () => {
    setSearchFilters({ specialty: '', location: '' });
  };

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleOpenPaymentFromContact = (formData, doc) => {
    setPaymentDoctor(doc || { name: 'Dr. Sarah Jenkins', specialty: formData.specialty, fee: '₹800' });
    setPaymentAppointmentData({
      patientName: formData.name,
      patientEmail: formData.email,
      patientPhone: formData.phone,
      type: 'Video Consultation',
      reason: formData.message || `Consultation for ${formData.specialty}`
    });
    setIsPaymentOpen(true);
  };

  const handleOpenLogin = () => {
    window.location.hash = '#/login';
  };

  const handleOpenRegister = () => {
    window.location.hash = '#/login';
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between selection:bg-[#ff6b2c] selection:text-white">
      
      {/* 1. Desktop Dark Navigation Bar */}
      <Navbar
        onOpenLogin={handleOpenLogin}
        onOpenRegister={handleOpenRegister}
      />

      {/* Main Sections Content */}
      <main className="flex-grow">
        
        {/* 2. Hero Section with Interactive Specialist Search & 4-Pillar Bar */}
        <Hero onSearch={handleHeroSearch} />

        {/* 3. Doctors Directory (Dynamically filtered by hero search) */}
        <Doctors
          filterSpecialty={searchFilters.specialty}
          filterLocation={searchFilters.location}
          onClearFilter={handleClearFilters}
          onSelectDoctor={handleSelectDoctor}
        />

        {/* 4. Specialties & Medical Departments */}
        <Services />

        {/* 5. How It Works - 4-Step Patient Journey */}
        <HowItWorks />

        {/* 6. About MedXpert Narrative & Clinical Excellence */}
        <About />

        {/* 7. Why Choose Us Advantages */}
        <WhyChooseUs />

        {/* 8. Patient Testimonials Reviews */}
        <Testimonials />

        {/* 9. Contact Form & Direct Doctor Appointment Booking */}
        <Contact
          selectedDoctor={selectedDoctor}
          onOpenPayment={handleOpenPaymentFromContact}
        />

      </main>

      {/* 10. Site Footer */}
      <Footer />

      {/* 11. Instant Payment Gateway Modal */}
      <PaymentGatewayModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        doctor={paymentDoctor}
        appointmentData={paymentAppointmentData}
        onPaymentSuccess={(data) => {
          console.log('Payment successful:', data);
        }}
      />

    </div>
  );
}
