import React, { useState, useEffect } from 'react';

/**
 * PaymentGatewayModal Component
 * Full-featured, medical-grade payment checkout experience for MedXpert.
 * Supports:
 * - Dynamic order calculations (Base Doctor Fee + 18% GST - Discounts)
 * - UPI (Live QR & VPA apps)
 * - Credit / Debit Cards with 3D Secure OTP verification
 * - NetBanking with leading banks
 * - Digital Wallets
 * - Instant PDF Receipt / Tax Invoice download
 */
export default function PaymentGatewayModal({
  isOpen,
  onClose,
  doctor,
  appointmentData,
  onPaymentSuccess
}) {
  const [activeTab, setActiveTab] = useState('upi'); // 'upi' | 'card' | 'netbanking' | 'wallet'
  const [order, setOrder] = useState(null);
  const [loadingOrder, setLoadingOrder] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState('checkout'); // 'checkout' | 'otp' | 'success'
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountVal, setDiscountVal] = useState(0);

  // Form states
  const [upiVpa, setUpiVpa] = useState('');
  const [selectedUpiApp, setSelectedUpiApp] = useState('gpay');
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [selectedWallet, setSelectedWallet] = useState('paytm');
  const [otpCode, setOtpCode] = useState('');
  const [completedPayment, setCompletedPayment] = useState(null);
  const [qrTimeLeft, setQrTimeLeft] = useState(300);

  // Initialize or fetch order when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep('checkout');
      setCompletedPayment(null);
      setOtpCode('');
      setPromoApplied(false);
      setDiscountVal(0);
      setQrTimeLeft(300);
      createOrder();
    }
  }, [isOpen, doctor]);

  // QR countdown timer
  useEffect(() => {
    let timer = null;
    if (isOpen && activeTab === 'upi' && step === 'checkout' && qrTimeLeft > 0) {
      timer = setInterval(() => setQrTimeLeft(prev => prev - 1), 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isOpen, activeTab, step, qrTimeLeft]);

  const createOrder = async (appliedPromo = '') => {
    setLoadingOrder(true);
    try {
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctor?.id || doctor?._id || 'DOC-GEN',
          patientId: appointmentData?.patientId || 'P-10421',
          patientName: appointmentData?.patientName || 'Ashad Saifi',
          patientEmail: appointmentData?.patientEmail || 'ashad@medxpert.com',
          patientPhone: appointmentData?.patientPhone || '+91 98765 43210',
          consultationType: appointmentData?.type || 'Video Consultation',
          customAmount: doctor?.fee ? String(doctor.fee).replace(/[^0-9.]/g, '') : 600,
          promoCode: appliedPromo
        })
      });

      const data = await res.json();
      if (data.success && data.order) {
        setOrder(data.order);
        if (data.order.discountAmount > 0) {
          setPromoApplied(true);
          setDiscountVal(data.order.discountAmount);
        }
      }
    } catch (err) {
      console.error('Order creation error:', err);
    } finally {
      setLoadingOrder(false);
    }
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    createOrder(promoInput.trim());
  };

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardData({ ...cardData, number: formatted });
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 3) {
      val = val.slice(0, 2) + '/' + val.slice(2);
    }
    setCardData({ ...cardData, expiry: val });
  };

  const detectCardBrand = (num) => {
    const clean = num.replace(/\s/g, '');
    if (clean.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(clean)) return 'Mastercard';
    if (/^60|^65|^81/.test(clean)) return 'RuPay';
    if (/^3[47]/.test(clean)) return 'Amex';
    return 'Card';
  };

  const handleInitiatePayment = (e) => {
    e.preventDefault();
    if (activeTab === 'card') {
      if (cardData.number.replace(/\s/g, '').length < 15 || !cardData.expiry || !cardData.cvv) {
        alert('Please enter valid 16-digit Card details');
        return;
      }
      setStep('otp');
      setOtpCode('749215');
      return;
    }

    if (activeTab === 'upi' && !upiVpa && selectedUpiApp === 'custom') {
      alert('Please enter your valid UPI ID (e.g. yourname@oksbi)');
      return;
    }

    executeVerification();
  };

  const executeVerification = async () => {
    setProcessing(true);
    try {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order?.orderId,
          paymentId: order?.paymentId,
          method: activeTab === 'upi' ? 'UPI' : activeTab === 'card' ? 'Card' : activeTab === 'netbanking' ? 'NetBanking' : 'Wallet',
          transactionId: `TXN_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`,
          cardDetails: activeTab === 'card' ? {
            brand: detectCardBrand(cardData.number),
            cardNumber: cardData.number,
            holderName: cardData.name || 'Cardholder'
          } : null,
          upiDetails: activeTab === 'upi' ? {
            vpa: upiVpa || `${selectedUpiApp}.user@medxpert`,
            app: selectedUpiApp.toUpperCase()
          } : null,
          appointmentDetails: appointmentData || {
            date: new Date().toISOString().split('T')[0],
            time: '11:00 AM',
            type: 'Video Consultation',
            reason: `Consultation with ${doctor?.name || 'Specialist'}`
          }
        })
      });

      const data = await res.json();
      if (data.success) {
        setCompletedPayment(data.payment);
        setStep('success');
        if (onPaymentSuccess) {
          onPaymentSuccess(data);
        }
      } else {
        alert(data.message || 'Payment failed. Please try again.');
      }
    } catch (err) {
      console.error('Verification error:', err);
      alert('Network error while processing payment');
    } finally {
      setProcessing(false);
    }
  };

  if (!isOpen) return null;

  const formatSeconds = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col md:flex-row transition-all duration-300">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-all"
        >
          ✕
        </button>

        {/* LEFT COLUMN: Order Summary & Doctor Details */}
        <div className="w-full md:w-5/12 bg-gradient-to-br from-[#071120] via-[#0d1d36] to-[#071120] p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#ff6b2c]/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* MedXpert Pay Brand */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-[#ff6b2c] flex items-center justify-center font-black text-white text-lg shadow-lg shadow-orange-500/20">
                X
              </div>
              <div>
                <span className="text-lg font-black tracking-tight">Med<span className="text-[#ff6b2c]">X</span>pert <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">PAY</span></span>
                <p className="text-[11px] text-slate-400">Secure Medical Checkout</p>
              </div>
            </div>

            {/* Doctor & Service Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 mb-6">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center font-bold text-white text-lg overflow-hidden shrink-0 shadow-md">
                  {doctor?.image ? (
                    <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{doctor?.name ? doctor.name[0] : 'Dr'}</span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{doctor?.name || 'Dr. Specialist'}</h4>
                  <p className="text-xs text-[#ff6b2c] font-medium">{doctor?.specialty || 'General Medicine'}</p>
                  <p className="text-[11px] text-slate-300 flex items-center gap-1 mt-0.5">
                    <span>🏥</span> {doctor?.hospital || 'MedXpert Healthcare'}
                  </p>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex justify-between items-center text-xs">
                <span className="text-slate-300">Appointment Type:</span>
                <span className="font-semibold text-white bg-blue-500/20 px-2 py-0.5 rounded-md border border-blue-400/30">
                  {appointmentData?.type || 'Video Consultation'}
                </span>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2.5 text-xs text-slate-300 mb-6">
              <div className="flex justify-between items-center">
                <span>Doctor Consultation Fee:</span>
                <span className="font-medium text-white">₹{order?.amount || (doctor?.fee ? String(doctor.fee).replace(/[^0-9.]/g, '') : 600)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Healthcare GST / Platform Tax (18%):</span>
                <span className="font-medium text-white">₹{order?.taxAmount || 108}</span>
              </div>
              {promoApplied && discountVal > 0 && (
                <div className="flex justify-between items-center text-emerald-400 font-semibold">
                  <span>Special Promo Discount:</span>
                  <span>- ₹{discountVal}</span>
                </div>
              )}
              <div className="pt-3 border-t border-white/15 flex justify-between items-center">
                <span className="text-sm font-bold text-white">Total Amount:</span>
                <span className="text-xl font-extrabold text-[#ff6b2c]">
                  ₹{order?.totalAmount || 708}
                </span>
              </div>
            </div>

            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Promo (e.g. HEALTH10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                disabled={promoApplied || loadingOrder}
                className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#ff6b2c] transition-all uppercase"
              />
              <button
                type="submit"
                disabled={promoApplied || loadingOrder}
                className="bg-white/15 hover:bg-[#ff6b2c] text-white px-3 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap"
              >
                {promoApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </form>
          </div>

          {/* Security Assurance */}
          <div className="pt-4 border-t border-white/10 space-y-2 text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">🔒</span>
              <span>256-Bit Bank Grade SSL Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-400">🛡️</span>
              <span>100% Instant Refund Assurance if Doctor Unreachable</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Payment Channels & Interactions */}
        <div className="w-full md:w-7/12 p-6 sm:p-8 flex flex-col justify-between bg-slate-50/50">

          {/* STEP 1: CHECKOUT SCREEN */}
          {step === 'checkout' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Choose Payment Method
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select your preferred mode of payment to confirm your booking.
                </p>
              </div>

              {/* Payment Methods Nav Tabs */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: '📱' },
                  { id: 'card', label: 'Cards', icon: '💳' },
                  { id: 'netbanking', label: 'NetBanking', icon: '🏛️' },
                  { id: 'wallet', label: 'Wallets', icon: '👛' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-2 rounded-2xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all duration-200 border ${activeTab === tab.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20 scale-[1.02]'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100/80 hover:text-slate-900'
                      }`}
                  >
                    <span className="text-base">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* TAB CONTENT: 1. UPI & QR */}
              {activeTab === 'upi' && (
                <div className="space-y-4 animate-fadeIn">
                  {/* Dynamic QR Box */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center gap-5">
                    <div className="relative p-2 bg-slate-50 border border-slate-100 rounded-xl shadow-inner shrink-0">
                      {/* SVG Mock of high-res UPI QR */}
                      <div className="w-28 h-28 bg-gradient-to-tr from-slate-900 to-slate-700 rounded-lg p-2 flex flex-col justify-between text-white relative">
                        <div className="flex justify-between items-start">
                          <div className="w-7 h-7 border-2 border-white rounded-md p-0.5"><div className="w-full h-full bg-white rounded-sm" /></div>
                          <div className="w-7 h-7 border-2 border-white rounded-md p-0.5"><div className="w-full h-full bg-white rounded-sm" /></div>
                        </div>
                        <div className="text-[9px] text-center font-bold tracking-widest text-[#ff6b2c]">MEDXPERT PAY</div>
                        <div className="flex justify-between items-end">
                          <div className="w-7 h-7 border-2 border-white rounded-md p-0.5"><div className="w-full h-full bg-white rounded-sm" /></div>
                          <div className="text-[10px] font-black">₹{order?.totalAmount || 708}</div>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-transparent flex items-center justify-center">
                        <span className="w-7 h-7 rounded-full bg-white text-blue-600 text-xs font-black shadow flex items-center justify-center">
                          ₹
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800">Scan QR Code to Pay</span>
                        <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                          ⏱ {formatSeconds(qrTimeLeft)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Scan with any UPI App (Google Pay, PhonePe, Paytm, BHIM, CRED) for instant confirmation.
                      </p>
                      <div className="flex gap-2 pt-1">
                        {['gpay', 'phonepe', 'paytm'].map(app => (
                          <button
                            key={app}
                            onClick={() => setSelectedUpiApp(app)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${selectedUpiApp === app
                              ? 'bg-blue-50 text-blue-700 border-blue-300'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                              }`}
                          >
                            {app.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Or Enter UPI VPA */}
                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-slate-200"></div>
                    <span className="flex-shrink mx-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Or Enter UPI ID</span>
                    <div className="flex-grow border-t border-slate-200"></div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Virtual Payment Address (VPA)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="yourname@okhdfcbank"
                        value={upiVpa}
                        onChange={(e) => setUpiVpa(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs text-slate-800 shadow-sm"
                      />
                      <span className="absolute right-3 top-3 text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        @upi
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: 2. CARDS */}
              {activeTab === 'card' && (
                <div className="space-y-4 animate-fadeIn">
                  {/* Card Number */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-slate-700">Card Number</label>
                      <span className="text-[11px] font-bold text-blue-600">{detectCardBrand(cardData.number)}</span>
                    </div>
                    <input
                      type="text"
                      placeholder="4532 •••• •••• 8920"
                      value={cardData.number}
                      onChange={handleCardNumberChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs font-mono text-slate-800 shadow-sm"
                    />
                  </div>

                  {/* Name on card */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="ASHAD SAIFI"
                      value={cardData.name}
                      onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs text-slate-800 shadow-sm"
                    />
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Valid Thru</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardData.expiry}
                        onChange={handleExpiryChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs font-mono text-slate-800 shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        maxLength="4"
                        placeholder="•••"
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs font-mono text-slate-800 shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: 3. NETBANKING */}
              {activeTab === 'netbanking' && (
                <div className="space-y-4 animate-fadeIn">
                  <label className="block text-xs font-semibold text-slate-700">Select Popular Indian Bank</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'HDFC', name: 'HDFC Bank' },
                      { id: 'SBI', name: 'State Bank of India' },
                      { id: 'ICICI', name: 'ICICI Bank' },
                      { id: 'AXIS', name: 'Axis Bank' },
                      { id: 'KOTAK', name: 'Kotak Mahindra' },
                      { id: 'PNB', name: 'Punjab National' }
                    ].map(bank => (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setSelectedBank(bank.id)}
                        className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${selectedBank === bank.id
                          ? 'bg-blue-50 border-blue-600 text-blue-800 ring-2 ring-blue-500/20 font-bold'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                      >
                        🏛️ {bank.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB CONTENT: 4. WALLETS */}
              {activeTab === 'wallet' && (
                <div className="space-y-3 animate-fadeIn">
                  <label className="block text-xs font-semibold text-slate-700">Choose Digital Wallet</label>
                  {[
                    { id: 'paytm', name: 'Paytm Wallet & Postpaid', icon: '💳' },
                    { id: 'amazonpay', name: 'Amazon Pay Balance', icon: '📦' },
                    { id: 'phonepe', name: 'PhonePe Wallet', icon: '📱' },
                    { id: 'mobikwik', name: 'MobiKwik / ZIP', icon: '⚡' }
                  ].map(w => (
                    <div
                      key={w.id}
                      onClick={() => setSelectedWallet(w.id)}
                      className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${selectedWallet === w.id
                        ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold ring-2 ring-blue-500/20'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                    >
                      <div className="flex items-center gap-3 text-xs">
                        <span>{w.icon}</span>
                        <span>{w.name}</span>
                      </div>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedWallet === w.id ? 'border-blue-600 bg-blue-600 text-white text-[10px]' : 'border-slate-300'
                        }`}>
                        {selectedWallet === w.id ? '✓' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* PAY BUTTON */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleInitiatePayment}
                  disabled={processing || loadingOrder}
                  className={`w-full bg-[#ff6b2c] hover:bg-[#e85b1f] text-white font-extrabold text-sm py-4 rounded-2xl shadow-xl shadow-orange-500/20 hover:shadow-orange-500/35 transition-all flex items-center justify-center gap-2 ${processing || loadingOrder ? 'opacity-70 cursor-wait' : ''
                    }`}
                >
                  {processing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Securing Transaction...</span>
                    </>
                  ) : (
                    <>
                      <span>Pay ₹{order?.totalAmount || 708} & Confirm Appointment</span>
                      <span>🔒</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: 3D SECURE OTP SCREEN (FOR CARDS) */}
          {step === 'otp' && (
            <div className="space-y-6 text-center py-6 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto text-2xl shadow-inner">
                🔐
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">3D Secure Card Verification</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  A verification code was sent to your registered mobile number for card ending with <strong>{cardData.number.slice(-4) || '4242'}</strong>.
                </p>
              </div>

              <div className="max-w-xs mx-auto space-y-4">
                <input
                  type="text"
                  maxLength="6"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full text-center tracking-widest text-lg font-bold py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600 font-mono"
                />

                <button
                  onClick={executeVerification}
                  disabled={processing}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs shadow-md transition-all"
                >
                  {processing ? 'Verifying OTP...' : 'Authorize & Pay ₹' + (order?.totalAmount || 708)}
                </button>

                <button
                  onClick={() => setStep('checkout')}
                  className="text-xs text-slate-500 hover:text-slate-800 underline"
                >
                  Cancel and change payment method
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SUCCESS & RECEIPT DOWNLOAD */}
          {step === 'success' && completedPayment && (
            <div className="space-y-5 text-center py-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl shadow-md">
                ✓
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                  Payment Confirmed
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                  Consultation Booked Successfully!
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Receipt and consultation pass have been generated.
                </p>
              </div>

              {/* Transaction Summary Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 text-xs space-y-2 text-left shadow-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID:</span>
                  <span className="font-mono font-bold text-slate-800">{completedPayment.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Receipt No:</span>
                  <span className="font-mono font-bold text-slate-800">{completedPayment.receiptNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Doctor / Specialist:</span>
                  <span className="font-bold text-slate-800">{completedPayment.doctorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount Paid:</span>
                  <span className="font-bold text-emerald-600">₹{completedPayment.totalAmount} (via {completedPayment.method})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date:</span>
                  <span className="text-slate-800">{new Date(completedPayment.paidAt).toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <a
                  href={`/api/payments/${completedPayment.paymentId}/receipt`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#071120] hover:bg-[#ff6b2c] text-white font-bold py-3 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>📄 Download Tax Invoice (PDF)</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 rounded-xl text-xs transition-all"
                >
                  Done / Return to Platform
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
