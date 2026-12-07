import React, { useState, useEffect } from 'react';
import { apiFetch } from '../utils/apiClient.js';

/**
 * PaymentGatewayModal Component - Humanized & Medical-Grade Checkout
 * 
 * Key Human-Centered Features:
 * - Transparent consultation summary and appointment details
 * - 1-Click promo coupons (HEALTH10, FIRST50) with immediate savings feedback
 * - UPI demo preview with app selection (GPay, PhonePe, Paytm, CRED)
 * - 1-Tap UPI ID suffix chips (@okhdfcbank, @oksbi, @paytm, @ybl, @axl)
 * - Interactive Debit/Credit Card preview with live card brand detection & security assurance
 * - Top Indian NetBanking selections & digital wallets with cashback badges
 * - Clear demo-payment and verification states
 * - Celebratory confirmation screen with WhatsApp/SMS notification reassurance and direct PDF tax invoice download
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
  const [checkoutError, setCheckoutError] = useState('');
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
  const [qrTimeLeft, setQrTimeLeft] = useState(295);
  const [copiedLink, setCopiedLink] = useState(false);

  // Initialize or fetch order when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep('checkout');
      setCompletedPayment(null);
      setOtpCode('');
      setPromoApplied(false);
      setDiscountVal(0);
      setPromoInput('');
      setQrTimeLeft(295);
      setOrder(null);
      setCheckoutError('');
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
    setCheckoutError('');
    setOrder(null);
    try {
      const res = await apiFetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctor?.id || doctor?._id || 'DOC-GEN',
          patientId: appointmentData?.patientId,
          patientName: appointmentData?.patientName,
          patientEmail: appointmentData?.patientEmail,
          patientPhone: appointmentData?.patientPhone,
          consultationType: appointmentData?.type || 'Video Consultation',
          customAmount: doctor?.fee ? String(doctor.fee).replace(/[^0-9.]/g, '') : 500,
          promoCode: appliedPromo
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.order) {
        throw new Error(data.message || 'Unable to prepare checkout. Please try again.');
      }

      setOrder(data.order);
      if (data.order.discountAmount > 0) {
        setPromoApplied(true);
        setDiscountVal(data.order.discountAmount);
      } else {
        setPromoApplied(false);
        setDiscountVal(0);
      }
    } catch (err) {
      console.error('Order creation error:', err);
      setCheckoutError(err.message || 'Unable to prepare checkout. Please try again.');
    } finally {
      setLoadingOrder(false);
    }
  };

  const handleApplyPromo = (codeToApply) => {
    const code = (typeof codeToApply === 'string' ? codeToApply : promoInput).trim().toUpperCase();
    if (!code) return;
    setPromoInput(code);
    createOrder(code);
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
    if (clean.startsWith('4')) return { name: 'Visa', color: 'from-blue-600 to-indigo-800', logo: 'VISA' };
    if (/^5[1-5]/.test(clean)) return { name: 'Mastercard', color: 'from-amber-600 to-red-700', logo: 'MC' };
    if (/^60|^65|^81/.test(clean)) return { name: 'RuPay', color: 'from-emerald-600 to-teal-800', logo: 'RuPay' };
    if (/^3[47]/.test(clean)) return { name: 'Amex', color: 'from-cyan-700 to-blue-900', logo: 'AMEX' };
    return { name: 'Card', color: 'from-slate-800 to-slate-900', logo: 'CARD' };
  };

  const handleInitiatePayment = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!order || loadingOrder) {
      setCheckoutError('Please wait while we prepare your checkout, then try again.');
      return;
    }

    setCheckoutError('');
    if (activeTab === 'card') {
      if (cardData.number.replace(/\s/g, '').length < 15 || !cardData.expiry || !cardData.cvv) {
        alert('Please enter valid 16-digit Card details (Number, Expiry MM/YY, and CVV)');
        return;
      }
      setStep('otp');
      setOtpCode('');
      return;
    }

    if (activeTab === 'upi' && !upiVpa && selectedUpiApp === 'custom') {
      alert('Please enter your valid UPI ID (e.g. yourname@okhdfcbank)');
      return;
    }

    executeVerification();
  };

  const executeVerification = async () => {
    if (!order || loadingOrder || processing) {
      setCheckoutError('Your checkout is not ready yet. Please try again.');
      return;
    }
    if (activeTab === 'card' && otpCode.length !== 6) {
      setCheckoutError('Enter the 6-digit demo verification code to continue.');
      return;
    }

    setCheckoutError('');
    setProcessing(true);
    try {
      const res = await apiFetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order?.orderId,
          paymentId: order?.paymentId,
          method: activeTab === 'upi' ? 'UPI' : activeTab === 'card' ? 'Card' : activeTab === 'netbanking' ? 'NetBanking' : 'Wallet',
          transactionId: `TXN_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`,
          cardDetails: activeTab === 'card' ? {
            brand: detectCardBrand(cardData.number).name,
            cardNumber: cardData.number,
            holderName: cardData.name || 'Cardholder'
          } : null,
          upiDetails: activeTab === 'upi' ? {
            vpa: upiVpa || `${selectedUpiApp}.user@medxpert`,
            app: selectedUpiApp.toUpperCase()
          } : null,
          appointmentDetails: appointmentData || {
            date: new Date().toISOString().split('T')[0],
            time: '11:30 AM',
            type: 'Video Consultation',
            reason: `Consultation with ${doctor?.name || 'Specialist'}`
          }
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.payment) {
        throw new Error(data.message || 'Payment could not be completed. Please try again.');
      }

      setCompletedPayment(data.payment);
      setStep('success');
      if (onPaymentSuccess) {
        onPaymentSuccess(data);
      }
    } catch (err) {
      console.error('Verification error:', err);
      setCheckoutError(err.message || 'Network error while processing payment. Please retry.');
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

  const currentTotal = order?.totalAmount || (discountVal ? Math.max(0, 590 - discountVal) : 590);
  const cardBrand = detectCardBrand(cardData.number);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto md:h-[min(90dvh,760px)] md:max-h-none md:overflow-hidden bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col md:flex-row transition-all duration-300">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-all shadow-sm"
          title="Close checkout"
        >
          ✕
        </button>

        {/* LEFT COLUMN: Humanized Medical Consultation Summary */}
        <div className="w-full md:w-5/12 md:min-h-0 md:overflow-y-auto bg-gradient-to-br from-[#103f3d] via-[#115e59] to-[#0f766e] p-6 sm:p-7 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-300/15 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* MedXpert Pay Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0d9488] to-[#2dd4bf] flex items-center justify-center font-black text-white text-base shadow-lg shadow-teal-500/25">
                  X
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black tracking-tight">Med<span className="text-[#5eead4]">X</span>pert</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Demo Checkout
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">No real payment is processed</p>
                </div>
              </div>
            </div>

            {/* Doctor Card with Humanized Trust Elements */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 mb-5 shadow-lg shadow-black/10">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="relative">
                  <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-500 to-blue-700 flex items-center justify-center font-bold text-white text-lg overflow-hidden shrink-0 shadow-md ring-2 ring-white/20">
                    {doctor?.image ? (
                      <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>{doctor?.name ? doctor.name.replace(/Dr\.?\s*/i, '').charAt(0) : 'D'}</span>
                    )}
                  </div>
                  {/* Online / Active Badge */}
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#115e59] rounded-full" title="Doctor is active for consultation" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-sm text-white truncate">{doctor?.name || 'Dr. Uma Prajapati'}</h4>
                    <span className="text-blue-400 text-xs shrink-0" title="Verified Specialist">✓</span>
                  </div>
                  <p className="text-xs text-[#99f6e4] font-semibold">{doctor?.specialty || 'Radiology & Imaging'}</p>
                  <p className="text-[11px] text-slate-300 flex items-center gap-1 mt-0.5 truncate">
                    <span>🏥</span> {doctor?.hospital || 'City Medical Center, New Delhi'}
                  </p>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/10 text-[11px] text-slate-300">
                Appointment details are confirmed only after successful payment.
              </div>

              {/* Consultation Details */}
              <div className="mt-2.5 pt-2.5 border-t border-white/10 flex justify-between items-center text-xs">
                <span className="text-slate-300 flex items-center gap-1">
                  <span>Appointment time</span>
                </span>
                <span className="font-semibold text-white bg-blue-500/25 px-2 py-0.5 rounded-md border border-blue-400/30 flex items-center gap-1">
                  <span>📹</span> {appointmentData?.type || 'Video Consultation'}
                </span>
              </div>
            </div>

            {/* Transparent Bill Breakdown */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-2.5 text-xs text-slate-300 mb-4">
              <div className="flex justify-between items-center">
                <span>Doctor Consultation Fee:</span>
                <span className="font-semibold text-white">₹{order?.amount || (doctor?.fee ? String(doctor.fee).replace(/[^0-9.]/g, '') : 500)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1" title="18% GST is included in the demo price">
                  <span>Platform & Medical Care Fee:</span>
                  <span className="text-[10px] text-slate-400 bg-white/10 px-1 rounded cursor-help">18% GST</span>
                </span>
                <span className="font-semibold text-white">₹{order?.taxAmount || 90}</span>
              </div>

              {promoApplied && discountVal > 0 && (
                <div className="flex justify-between items-center text-emerald-400 font-bold bg-emerald-500/15 p-2 rounded-lg border border-emerald-400/25">
                  <span className="flex items-center gap-1">
                    <span>🎉</span> Promo Applied:
                  </span>
                  <span>- ₹{discountVal}</span>
                </div>
              )}

              <div className="pt-2.5 border-t border-white/15 flex justify-between items-baseline">
                <div>
                  <span className="text-xs text-slate-300 block">Total Payable:</span>
                  <span className="text-[10px] text-emerald-400">✓ No hidden convenience charges</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-[#5eead4]">
                    ₹{currentTotal}
                  </span>
                </div>
              </div>
            </div>

            {/* Clickable Promo Coupons */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-semibold text-slate-300">Available Offers:</span>
                {promoApplied && (
                  <span className="text-[10px] text-emerald-400 font-bold">Offer active ✓</span>
                )}
              </div>
              <div className="flex gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => handleApplyPromo('HEALTH10')}
                  disabled={loadingOrder}
                  className="flex-1 py-1 px-2 rounded-lg text-[10px] font-bold border border-dashed border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-all text-left flex items-center justify-between"
                >
                  <span>🏷️ HEALTH10</span>
                  <span className="text-emerald-400">10% OFF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPromo('FIRST50')}
                  disabled={loadingOrder}
                  className="flex-1 py-1 px-2 rounded-lg text-[10px] font-bold border border-dashed border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 transition-all text-left flex items-center justify-between"
                >
                  <span>⚡ FIRST50</span>
                  <span className="text-amber-400">₹50 OFF</span>
                </button>
              </div>

              {/* Custom Promo Input */}
              <form onSubmit={(e) => { e.preventDefault(); handleApplyPromo(promoInput); }} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Promo Code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  disabled={promoApplied || loadingOrder}
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#5eead4] transition-all uppercase"
                />
                <button
                  type="submit"
                  disabled={promoApplied || loadingOrder || !promoInput.trim()}
                  className="bg-white/15 hover:bg-[#0d9488] disabled:opacity-50 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap"
                >
                  {promoApplied ? 'Applied ✓' : 'Apply'}
                </button>
              </form>
            </div>
          </div>

          {/* Demo checkout notice */}
          <div className="pt-3 border-t border-white/10 space-y-2 text-[11px] text-slate-300">
            <div className="flex items-start gap-2">
              <span className="text-emerald-400 text-sm mt-[-2px]">🛡️</span>
              <div>
                <strong className="text-white block font-medium">Demo payment only</strong>
                <span className="text-slate-400 text-[10px]">No real money will be charged and no bank is contacted.</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 text-sm mt-[-2px]">🔒</span>
              <div>
                <strong className="text-white block font-medium">Use test details only</strong>
                <span className="text-slate-400 text-[10px]">Do not enter real card or UPI credentials.</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Payment Channels & Interactions */}
        <div className="w-full md:w-7/12 md:min-h-0 md:overflow-y-auto p-6 sm:p-7 flex flex-col justify-between bg-[#f4f8fa]">

          {/* STEP 1: CHECKOUT SCREEN */}
          {step === 'checkout' && (
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    Choose Payment Mode
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Demo checkout only — no real payment will be charged.
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Demo mode
                </div>
              </div>

              {/* Payment Methods Nav Tabs */}
              <div className="grid grid-cols-4 gap-2 mb-5">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: '⚡', badge: 'Fastest' },
                  { id: 'card', label: 'Cards', icon: '💳', badge: '' },
                  { id: 'netbanking', label: 'NetBanking', icon: '🏛️', badge: '' },
                  { id: 'wallet', label: 'Wallets', icon: '👛', badge: 'Offers' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative py-2.5 px-2 rounded-2xl text-xs font-bold flex flex-col items-center gap-1 transition-all duration-200 border ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25 scale-[1.02]'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.badge && (
                      <span className={`absolute -top-2 right-1 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full ${
                        activeTab === tab.id ? 'bg-amber-400 text-slate-950' : 'bg-emerald-500 text-white'
                      }`}>
                        {tab.badge}
                      </span>
                    )}
                    <span className="text-base">{tab.icon}</span>
                    <span className="text-[11px]">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* TAB CONTENT: 1. UPI & QR */}
              {activeTab === 'upi' && (
                <div className="space-y-4 animate-fadeIn">
                  {/* High-Fidelity Indian UPI QR Box */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
                    
                    {/* Realistic Scalable SVG QR Code */}
                    <div className="relative p-2.5 bg-white border-2 border-slate-200 rounded-2xl shadow-md shrink-0 flex flex-col items-center">
                      <div className="w-32 h-32 relative bg-white flex items-center justify-center p-1 rounded-xl">
                        <svg className="w-full h-full text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                          {/* Corner Markers */}
                          {/* Top-Left */}
                          <rect x="5" y="5" width="26" height="26" rx="4" fill="#0f172a" />
                          <rect x="9" y="9" width="18" height="18" rx="2" fill="#ffffff" />
                          <rect x="13" y="13" width="10" height="10" rx="1" fill="#0f172a" />
                          
                          {/* Top-Right */}
                          <rect x="69" y="5" width="26" height="26" rx="4" fill="#0f172a" />
                          <rect x="73" y="9" width="18" height="18" rx="2" fill="#ffffff" />
                          <rect x="77" y="13" width="10" height="10" rx="1" fill="#0f172a" />
                          
                          {/* Bottom-Left */}
                          <rect x="5" y="69" width="26" height="26" rx="4" fill="#0f172a" />
                          <rect x="9" y="73" width="18" height="18" rx="2" fill="#ffffff" />
                          <rect x="13" y="77" width="10" height="10" rx="1" fill="#0f172a" />

                          {/* Data Pattern Dots */}
                          <rect x="35" y="7" width="5" height="5" rx="1" />
                          <rect x="44" y="7" width="5" height="5" rx="1" />
                          <rect x="53" y="7" width="5" height="5" rx="1" />
                          <rect x="35" y="16" width="5" height="5" rx="1" />
                          <rect x="53" y="16" width="5" height="5" rx="1" />
                          <rect x="44" y="25" width="5" height="5" rx="1" />
                          <rect x="62" y="25" width="5" height="5" rx="1" />

                          <rect x="7" y="35" width="5" height="5" rx="1" />
                          <rect x="16" y="35" width="5" height="5" rx="1" />
                          <rect x="25" y="44" width="5" height="5" rx="1" />
                          <rect x="7" y="53" width="5" height="5" rx="1" />
                          <rect x="16" y="62" width="5" height="5" rx="1" />

                          <rect x="69" y="35" width="5" height="5" rx="1" />
                          <rect x="78" y="35" width="5" height="5" rx="1" />
                          <rect x="87" y="35" width="5" height="5" rx="1" />
                          <rect x="69" y="44" width="5" height="5" rx="1" />
                          <rect x="87" y="53" width="5" height="5" rx="1" />
                          <rect x="78" y="62" width="5" height="5" rx="1" />

                          <rect x="35" y="69" width="5" height="5" rx="1" />
                          <rect x="44" y="69" width="5" height="5" rx="1" />
                          <rect x="53" y="78" width="5" height="5" rx="1" />
                          <rect x="62" y="87" width="5" height="5" rx="1" />
                          <rect x="44" y="87" width="5" height="5" rx="1" />
                          <rect x="35" y="87" width="5" height="5" rx="1" />
                          <rect x="78" y="78" width="5" height="5" rx="1" />
                          <rect x="87" y="87" width="5" height="5" rx="1" />

                          {/* Center UPI Shield Logo Background */}
                          <rect x="36" y="36" width="28" height="28" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                        </svg>

                        {/* Centered Indian UPI Badge */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00baf2] via-blue-600 to-[#002970] p-0.5 shadow-md flex items-center justify-center">
                            <span className="text-white text-[9px] font-black tracking-tighter">UPI</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[10px] font-extrabold text-slate-600 mt-1 flex items-center gap-1">
                        <span>₹{currentTotal}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-emerald-600">Demo preview</span>
                      </div>
                    </div>

                    {/* QR Details & Indian UPI Apps */}
                    <div className="space-y-2 text-left flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <span>UPI checkout preview</span>
                        </span>
                        <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          ⏱ {formatSeconds(qrTimeLeft)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        This visual preview is not scannable. Choose a UPI option below to continue the demo.
                      </p>

                      {/* Official UPI App Intent Buttons */}
                      <div className="pt-1">
                        <span className="text-[10px] text-slate-400 font-semibold block mb-1.5">Supported UPI Apps:</span>
                        <div className="grid grid-cols-4 gap-1.5">
                          {[
                            { id: 'gpay', name: 'GPay', color: 'text-blue-700 bg-blue-50 border-blue-200', icon: '🔵' },
                            { id: 'phonepe', name: 'PhonePe', color: 'text-purple-700 bg-purple-50 border-purple-200', icon: '🟣' },
                            { id: 'paytm', name: 'Paytm', color: 'text-cyan-800 bg-cyan-50 border-cyan-200', icon: '🔷' },
                            { id: 'cred', name: 'CRED', color: 'text-slate-800 bg-slate-100 border-slate-300', icon: '⚡' }
                          ].map(app => (
                            <button
                              key={app.id}
                              type="button"
                              onClick={() => setSelectedUpiApp(app.id)}
                              className={`py-1.5 px-1 rounded-xl text-[11px] font-bold border transition-all text-center flex items-center justify-center gap-1 ${
                                selectedUpiApp === app.id
                                  ? `${app.color} ring-2 ring-blue-500/30 font-black scale-[1.02]`
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <span className="text-[10px]">{app.icon}</span>
                              <span>{app.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Or Enter UPI VPA */}
                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-slate-200"></div>
                    <span className="flex-shrink mx-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Or Pay via UPI ID / VPA
                    </span>
                    <div className="flex-grow border-t border-slate-200"></div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-slate-700">
                        Enter UPI ID
                      </label>
                      <span className="text-[10px] text-slate-400">e.g. mobileNumber@upi</span>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="yourname@okhdfcbank"
                        value={upiVpa}
                        onChange={(e) => setUpiVpa(e.target.value.trim().toLowerCase())}
                        className="w-full pl-3.5 pr-20 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs text-slate-800 shadow-sm transition-all"
                      />
                      <span className="absolute right-2 top-2 text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        @upi
                      </span>
                    </div>

                    {/* Quick Handle Suggestions Chips */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="text-[10px] text-slate-400">Quick append:</span>
                      {['@okhdfcbank', '@oksbi', '@paytm', '@ybl', '@axl'].map(suffix => (
                        <button
                          key={suffix}
                          type="button"
                          onClick={() => {
                            const base = upiVpa.includes('@') ? upiVpa.split('@')[0] : upiVpa;
                            setUpiVpa((base || 'yourname') + suffix);
                          }}
                          className="text-[10px] font-medium bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200 transition-colors"
                        >
                          {suffix}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: 2. CARDS */}
              {activeTab === 'card' && (
                <div className="space-y-3.5 animate-fadeIn">
                  {/* Interactive Visual Card Mockup */}
                  <div className={`w-full bg-gradient-to-r ${cardBrand.color} rounded-2xl p-4 text-white shadow-lg relative overflow-hidden transition-all duration-300`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="w-8 h-6 bg-amber-400/80 rounded-md border border-amber-300 shadow-inner" title="Chip" />
                      <div className="text-right">
                        <span className="text-xs font-black tracking-widest px-2 py-0.5 bg-white/20 rounded border border-white/30">
                          {cardBrand.logo}
                        </span>
                      </div>
                    </div>

                    <div className="font-mono text-sm tracking-wider font-bold mb-3 drop-shadow">
                      {cardData.number || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end text-[10px] uppercase text-slate-200">
                      <div>
                        <span className="block text-[8px] text-slate-300">Cardholder</span>
                        <span className="font-bold tracking-wide truncate max-w-[150px] inline-block">
                          {cardData.name || 'ASHAD SAIFI'}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[8px] text-slate-300">Expires</span>
                        <span className="font-bold font-mono">
                          {cardData.expiry || 'MM/YY'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Form */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8920"
                        value={cardData.number}
                        onChange={handleCardNumberChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs font-mono text-slate-800 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Name on Card</label>
                      <input
                        type="text"
                        placeholder="Enter full name as on card"
                        value={cardData.name}
                        onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs text-slate-800 shadow-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Valid Thru (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardData.expiry}
                          onChange={handleExpiryChange}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs font-mono text-slate-800 shadow-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">CVV / Security Code</label>
                        <input
                          type="password"
                          maxLength="4"
                          placeholder="•••"
                          value={cardData.cvv}
                          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-xs font-mono text-slate-800 shadow-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 flex items-center gap-1.5 pt-1">
                    <span>Demo</span> Use test card details only. Do not enter real card credentials.
                  </p>
                </div>
              )}

              {/* TAB CONTENT: 3. NETBANKING */}
              {activeTab === 'netbanking' && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold text-slate-700">Select Popular Indian Bank</label>
                    <span className="text-[10px] text-emerald-600 font-semibold">Demo selection only</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'HDFC', name: 'HDFC Bank', color: 'border-blue-700' },
                      { id: 'SBI', name: 'State Bank', color: 'border-cyan-600' },
                      { id: 'ICICI', name: 'ICICI Bank', color: 'border-amber-700' },
                      { id: 'AXIS', name: 'Axis Bank', color: 'border-rose-700' },
                      { id: 'KOTAK', name: 'Kotak Bank', color: 'border-red-600' },
                      { id: 'PNB', name: 'Punjab National', color: 'border-amber-600' }
                    ].map(bank => (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setSelectedBank(bank.id)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                          selectedBank === bank.id
                            ? 'bg-blue-50 border-blue-600 text-blue-900 ring-2 ring-blue-500/20 font-bold shadow-sm'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-base mb-1">🏛️</div>
                        <div className="text-[11px] font-bold leading-tight">{bank.name}</div>
                      </button>
                    ))}
                  </div>

                  {/* All Other Banks Dropdown */}
                  <div className="pt-1">
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Or choose other 50+ banks:</label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
                    >
                      <option value="HDFC">HDFC Bank</option>
                      <option value="SBI">State Bank of India</option>
                      <option value="ICICI">ICICI Bank</option>
                      <option value="AXIS">Axis Bank</option>
                      <option value="KOTAK">Kotak Mahindra Bank</option>
                      <option value="PNB">Punjab National Bank</option>
                      <option value="BOB">Bank of Baroda</option>
                      <option value="CANARA">Canara Bank</option>
                      <option value="UNION">Union Bank of India</option>
                      <option value="INDUSIND">IndusInd Bank</option>
                      <option value="IDFC">IDFC First Bank</option>
                      <option value="YES">Yes Bank</option>
                    </select>
                  </div>
                </div>
              )}

              {/* TAB CONTENT: 4. WALLETS */}
              {activeTab === 'wallet' && (
                <div className="space-y-2.5 animate-fadeIn">
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-slate-700">Choose Digital Wallet</label>
                    <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 font-bold">Demo selection</span>
                  </div>

                  {[
                    { id: 'paytm', name: 'Paytm Wallet & Postpaid', icon: '🔷' },
                    { id: 'amazonpay', name: 'Amazon Pay Balance', icon: '📦' },
                    { id: 'phonepe', name: 'PhonePe Wallet', icon: '🟣' },
                    { id: 'mobikwik', name: 'MobiKwik / ZIP PayLater', icon: '⚡' }
                  ].map(w => (
                    <div
                      key={w.id}
                      onClick={() => setSelectedWallet(w.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        selectedWallet === w.id
                          ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold ring-2 ring-blue-500/20 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="text-base">{w.icon}</span>
                        <div>
                          <div className="font-bold text-slate-800">{w.name}</div>
                          <div className="text-[10px] text-emerald-600 font-medium">Demo option only</div>
                        </div>
                      </div>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selectedWallet === w.id ? 'border-blue-600 bg-blue-600 text-white text-[10px]' : 'border-slate-300'
                      }`}>
                        {selectedWallet === w.id ? '✓' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* PAY BUTTON (Humanized CTA) */}
              <div className="mt-6 pt-2">
                {checkoutError && (
                  <div
                    role="alert"
                    className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-800"
                  >
                    <span>{checkoutError}</span>
                    {!order && !loadingOrder && (
                      <button
                        type="button"
                        onClick={() => createOrder(promoInput)}
                        className="shrink-0 font-bold underline underline-offset-2"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleInitiatePayment}
                  disabled={processing || loadingOrder || !order}
                  className={`w-full bg-[#0f766e] hover:bg-[#115e59] text-white font-bold text-sm py-3.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                    processing || loadingOrder || !order ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {loadingOrder ? (
                    <span>Preparing checkout...</span>
                  ) : processing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Processing demo payment...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete demo payment · ₹{currentTotal}</span>
                      <span>➔</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-400 mt-2.5">
                  <span className="flex items-center gap-1">
                    <span>Demo</span> No real payment
                  </span>
                  <span>•</span>
                  <span>Demo only</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: 3D SECURE OTP SCREEN (FOR CARDS) */}
          {step === 'otp' && (
            <div className="space-y-5 text-center py-4 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center mx-auto text-2xl shadow-sm">
                🔐
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">Card Verification · Demo</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
                  Demo verification for the card ending in <strong>{cardData.number.slice(-4)}</strong>. No bank is contacted.
                </p>
              </div>

              <div className="max-w-xs mx-auto space-y-3.5">
                <input
                  type="text"
                  maxLength="6"
                  aria-label="Demo verification code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter any 6 digits (demo)"
                  className="w-full text-center tracking-widest text-xl font-black py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600 font-mono shadow-inner"
                />
                <p className="text-[11px] text-slate-500">Demo verification only. No bank OTP is sent.</p>
                {checkoutError && (
                  <p role="alert" className="text-left text-xs text-rose-700">{checkoutError}</p>
                )}

                <button
                  onClick={executeVerification}
                  disabled={processing || otpCode.length !== 6 || !order}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3.5 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {processing ? 'Processing demo payment...' : `Complete demo payment · ₹${currentTotal}`}
                </button>

                <div className="flex justify-between items-center text-xs pt-1">
                  <button
                    onClick={() => setStep('checkout')}
                    className="text-slate-500 hover:text-slate-800"
                  >
                    Change Method
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CELEBRATORY SUCCESS & NEXT STEPS */}
          {step === 'success' && completedPayment && (
            <div className="space-y-4 text-center py-2 animate-fadeIn">
              {/* Animated Success Badge */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center mx-auto text-3xl shadow-lg shadow-emerald-500/25 ring-4 ring-emerald-100">
                ✓
              </div>

              <div>
                <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
                  Demo Payment Complete • Booking Confirmed
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-2">
                  You're all set for your consultation! 🎉
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  This was a demo transaction. No real money was charged.
                </p>
              </div>

              {/* Consultation Details Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 text-xs space-y-2 text-left shadow-sm">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <span className="text-slate-500">Doctor Assigned:</span>
                  <span className="font-bold text-slate-900">{completedPayment.doctorName || doctor?.name || 'Dr. Uma Prajapati'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Scheduled Time:</span>
                  <span className="font-bold text-blue-700">Today at 11:30 AM (15 Mins)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Transaction ID:</span>
                  <span className="font-mono text-[11px] font-bold text-slate-700">{completedPayment.transactionId}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Official Receipt:</span>
                  <span className="font-mono text-[11px] font-bold text-slate-700">{completedPayment.receiptNumber}</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-slate-100">
                  <span className="text-slate-500">Amount Paid:</span>
                  <span className="font-black text-emerald-600 text-sm">₹{completedPayment.totalAmount} (via {completedPayment.method})</span>
                </div>
              </div>

              {/* Next Steps Guide (Human touch) */}
              <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-3 text-left text-[11px] text-blue-900 space-y-1">
                <span className="font-bold block">What happens next?</span>
                <div className="text-blue-800 space-y-0.5">
                  <p>1. Keep your medical reports or symptoms ready.</p>
                  <p>2. The doctor will review your history 5 mins before the slot.</p>
                  <p>3. Join using the video room link below.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <a
                  href={`/api/payments/${completedPayment.paymentId}/receipt`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0f766e] hover:bg-[#115e59] text-white font-bold py-3 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>📄 Download Receipt (PDF)</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 rounded-xl text-xs transition-all"
                >
                  Done / Return to MedXpert
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
