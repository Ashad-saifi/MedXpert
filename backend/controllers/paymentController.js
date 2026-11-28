import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import Payment from "../models/Payment.js";
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import ActivityLog from "../models/ActivityLog.js";
import Notification from "../models/Notification.js";
import { broadcastGlobalEvent } from "../server.js";

const addLog = async (user, action, status = "Success", ip = "127.0.0.1") => {
    try {
        const time = new Date().toTimeString().split(' ')[0];
        await ActivityLog.create({ time, user, action, ip, status });
    } catch (e) {
        console.error("Log creation error:", e);
    }
};

// Helper: Parse currency strings like "₹800", "$50", "800 INR" to a float number
const parseFeeAmount = (feeString, defaultAmount = 500) => {
    if (!feeString) return defaultAmount;
    if (typeof feeString === 'number') return feeString;
    const cleaned = String(feeString).replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) || num <= 0 ? defaultAmount : num;
};

// @desc    Initiate a new payment order for doctor consultation or medical bill
// @route   POST /api/payments/create-order
// @access  Public / Patient
export const createPaymentOrder = async (req, res) => {
    try {
        const {
            doctorId,
            patientId,
            appointmentId,
            consultationType = "Video Consultation",
            customAmount,
            patientName,
            patientEmail,
            patientPhone,
            promoCode
        } = req.body;

        let doctor = null;
        if (doctorId) {
            doctor = await Doctor.findOne({
                $or: [{ id: doctorId }, { _id: doctorId.match(/^[0-9a-fA-F]{24}$/) ? doctorId : null }]
            });
        }

        // Prevent payment order if doctor is offline
        if (doctor && (doctor.availability === "Offline" || doctor.status === "Offline")) {
            return res.status(400).json({
                success: false,
                message: `Dr. ${doctor.name} is currently offline and unavailable for consultation booking. Please select an active doctor.`
            });
        }

        let patient = null;
        if (patientId) {
            patient = await Patient.findOne({
                $or: [{ id: patientId }, { _id: patientId.match(/^[0-9a-fA-F]{24}$/) ? patientId : null }]
            });
        }

        const baseAmount = customAmount ? parseFloat(customAmount) : (doctor ? parseFeeAmount(doctor.fee, 600) : 500);
        const taxRate = 0.18; // 18% GST / Service charge
        const taxAmount = Math.round(baseAmount * taxRate);
        
        let discountAmount = 0;
        if (promoCode && (promoCode.toUpperCase() === 'HEALTH10' || promoCode.toUpperCase() === 'MEDXPERT10')) {
            discountAmount = Math.round(baseAmount * 0.10);
        } else if (promoCode && promoCode.toUpperCase() === 'FIRST50') {
            discountAmount = Math.min(100, Math.round(baseAmount * 0.20));
        }

        const totalAmount = Math.max(0, baseAmount + taxAmount - discountAmount);

        const timestamp = Date.now();
        const rand = Math.floor(1000 + Math.random() * 9000);
        const orderId = `ORD_${timestamp}_${rand}`;
        const paymentId = `PAY_${timestamp}_${rand}`;
        const receiptNumber = `REC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

        const payment = await Payment.create({
            paymentId,
            orderId,
            receiptNumber,
            appointmentId: appointmentId || "",
            patientId: patient ? patient.id : (patientId || "P-GUEST"),
            patientName: patient ? patient.name : (patientName || "Guest Patient"),
            patientEmail: patient ? patient.email : (patientEmail || "patient@medxpert.com"),
            patientPhone: patient ? patient.phone : (patientPhone || "+91 9876543210"),
            doctorId: doctor ? doctor.id : (doctorId || "DOC-GEN"),
            doctorName: doctor ? doctor.name : "Consulting Physician",
            doctorSpecialty: doctor ? (doctor.specialty || "General Medicine") : "General Medicine",
            consultationType,
            amount: baseAmount,
            taxAmount,
            discountAmount,
            totalAmount,
            currency: "INR",
            status: "Created",
            notes: `Consultation fee for ${doctor ? doctor.name : 'Doctor Appointment'}`
        });

        res.status(201).json({
            success: true,
            order: {
                orderId: payment.orderId,
                paymentId: payment.paymentId,
                receiptNumber: payment.receiptNumber,
                amount: payment.amount,
                taxAmount: payment.taxAmount,
                discountAmount: payment.discountAmount,
                totalAmount: payment.totalAmount,
                currency: payment.currency,
                doctor: {
                    id: payment.doctorId,
                    name: payment.doctorName,
                    specialty: payment.doctorSpecialty,
                    image: doctor ? (doctor.image || doctor.profileImage) : null
                },
                patient: {
                    id: payment.patientId,
                    name: payment.patientName,
                    email: payment.patientEmail,
                    phone: payment.patientPhone
                }
            }
        });
    } catch (error) {
        console.error("Payment Order Creation Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Verify and finalize payment (Simulation / Live Gateway Callback)
// @route   POST /api/payments/verify
// @access  Public / Patient
export const verifyPayment = async (req, res) => {
    try {
        const {
            orderId,
            paymentId,
            method = "UPI",
            transactionId,
            cardDetails,
            upiDetails,
            appointmentDetails,
            gatewayResponse
        } = req.body;

        const payment = await Payment.findOne({
            $or: [
                { orderId: orderId || "NONE" },
                { paymentId: paymentId || "NONE" }
            ]
        });

        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment order not found" });
        }

        const generatedTxnId = transactionId || `TXN_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

        payment.status = "Completed";
        payment.method = method;
        payment.transactionId = generatedTxnId;
        payment.paidAt = new Date();
        payment.paymentGateway = "MedXpertPay";
        
        if (cardDetails) {
            payment.cardDetails = {
                brand: cardDetails.brand || "Visa",
                last4: cardDetails.cardNumber ? String(cardDetails.cardNumber).slice(-4) : "4242",
                holderName: cardDetails.holderName || payment.patientName
            };
        }

        if (upiDetails) {
            payment.upiDetails = {
                vpa: upiDetails.vpa || "patient@upi",
                app: upiDetails.app || "GPay"
            };
        }

        if (gatewayResponse) {
            payment.gatewayResponse = gatewayResponse;
        }

        let linkedAppointment = null;

        // If appointment already exists, link and mark Paid
        if (payment.appointmentId) {
            linkedAppointment = await Appointment.findOne({ id: payment.appointmentId });
            if (linkedAppointment) {
                linkedAppointment.paymentStatus = "Paid";
                linkedAppointment.status = "Confirmed";
                linkedAppointment.paymentId = payment.paymentId;
                linkedAppointment.amountPaid = payment.totalAmount;
                linkedAppointment.paymentMethod = method;
                await linkedAppointment.save();
            }
        }

        // If appointmentDetails passed along with payment verification, create or update appointment
        if (!linkedAppointment && appointmentDetails) {
            const count = await Appointment.countDocuments();
            const nextApptId = `A-${500 + count + 1}`;
            
            const doctor = await Doctor.findOne({ id: payment.doctorId });
            const patient = await Patient.findOne({ id: payment.patientId });

            linkedAppointment = await Appointment.create({
                id: nextApptId,
                patient: patient ? patient._id : (doctor ? doctor._id : null),
                doctor: doctor ? doctor._id : (patient ? patient._id : null),
                patientId: payment.patientId,
                doctorId: payment.doctorId,
                patientName: payment.patientName,
                doctorName: payment.doctorName,
                date: appointmentDetails.date || new Date().toISOString().split("T")[0],
                time: appointmentDetails.time || "10:30 AM",
                dateTime: appointmentDetails.dateTime || new Date().toISOString(),
                type: appointmentDetails.type || payment.consultationType || "Video Consultation",
                status: "Confirmed",
                paymentStatus: "Paid",
                paymentId: payment.paymentId,
                consultationFee: payment.amount,
                amountPaid: payment.totalAmount,
                paymentMethod: method,
                reason: appointmentDetails.reason || `Paid consultation with ${payment.doctorName}`
            });

            payment.appointmentId = linkedAppointment.id;
            payment.appointment = linkedAppointment._id;
        }

        await payment.save();

        // Create log & notification
        await addLog(
            payment.patientName,
            `Paid ₹${payment.totalAmount} via ${method} for consultation with ${payment.doctorName} (Receipt: ${payment.receiptNumber})`
        );

        try {
            await Notification.create({
                userId: payment.patientId,
                title: "Payment Successful",
                message: `Your payment of ₹${payment.totalAmount} for consultation with ${payment.doctorName} was confirmed. Transaction ID: ${generatedTxnId}.`,
                type: "payment",
                read: false
            });
        } catch (ne) {
            // non-fatal
        }

        broadcastGlobalEvent({
            type: 'db-sync',
            entity: 'payment',
            action: 'completed',
            paymentId: payment.paymentId,
            appointmentId: payment.appointmentId,
            amount: payment.totalAmount,
            message: `Payment received: ₹${payment.totalAmount} from ${payment.patientName} via ${method}`
        });

        res.json({
            success: true,
            message: "Payment processed and confirmed successfully",
            payment: {
                paymentId: payment.paymentId,
                orderId: payment.orderId,
                transactionId: payment.transactionId,
                receiptNumber: payment.receiptNumber,
                amount: payment.amount,
                taxAmount: payment.taxAmount,
                totalAmount: payment.totalAmount,
                method: payment.method,
                status: payment.status,
                paidAt: payment.paidAt,
                appointmentId: payment.appointmentId,
                doctorName: payment.doctorName,
                patientName: payment.patientName
            },
            appointment: linkedAppointment
        });
    } catch (error) {
        console.error("Payment Verification Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get payment history / transactions
// @route   GET /api/payments/history
// @access  Public / Authenticated
export const getPaymentHistory = async (req, res) => {
    try {
        const { patientId, doctorId, limit = 50 } = req.query;
        const query = {};
        
        if (patientId) query.patientId = patientId;
        if (doctorId) query.doctorId = doctorId;

        const payments = await Payment.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit));

        res.json({ success: true, count: payments.length, payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get payment details by ID
// @route   GET /api/payments/:id
// @access  Public
export const getPaymentById = async (req, res) => {
    try {
        const payment = await Payment.findOne({
            $or: [
                { paymentId: req.params.id },
                { orderId: req.params.id },
                { transactionId: req.params.id }
            ]
        });

        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment transaction not found" });
        }

        res.json({ success: true, payment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Generate and download PDF receipt / invoice
// @route   GET /api/payments/:id/receipt
// @access  Public
export const downloadReceiptPdf = async (req, res) => {
    try {
        const payment = await Payment.findOne({
            $or: [
                { paymentId: req.params.id },
                { orderId: req.params.id },
                { receiptNumber: req.params.id }
            ]
        });

        if (!payment) {
            return res.status(404).json({ success: false, message: "Receipt not found for this identifier" });
        }

        // Generate QR code data URI for verification
        const qrData = `MEDXPERT-INVOICE:${payment.receiptNumber}|TXN:${payment.transactionId || 'PENDING'}|AMT:INR${payment.totalAmount}|DATE:${payment.paidAt || payment.createdAt}`;
        const qrImageBuffer = await QRCode.toBuffer(qrData, { width: 120, margin: 1 });

        const doc = new PDFDocument({ margin: 40, size: 'A4' });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="MedXpert-Invoice-${payment.receiptNumber}.pdf"`);

        doc.pipe(res);

        // Header Background Bar
        doc.rect(0, 0, doc.page.width, 100).fill('#071120');

        // Brand Name
        doc.fillColor('#FFFFFF')
           .font('Helvetica-Bold')
           .fontSize(22)
           .text('MedXpert Healthcare', 40, 30);

        doc.fillColor('#ff6b2c')
           .fontSize(11)
           .font('Helvetica')
           .text('ADVANCED TELEMEDICINE & CLINICAL EHR PLATFORM', 40, 58);

        // Invoice Title Badge
        doc.fillColor('#FFFFFF')
           .font('Helvetica-Bold')
           .fontSize(18)
           .text('TAX INVOICE / RECEIPT', 350, 35, { align: 'right' });

        doc.fillColor('#94a3b8')
           .fontSize(10)
           .font('Helvetica')
           .text(`Receipt #: ${payment.receiptNumber}`, 350, 60, { align: 'right' });

        doc.moveDown(4);

        // Meta info section
        const startY = 120;
        
        // Billed To Column
        doc.fillColor('#64748b').font('Helvetica-Bold').fontSize(10).text('BILLED TO (PATIENT):', 40, startY);
        doc.fillColor('#0f172a').font('Helvetica-Bold').fontSize(12).text(payment.patientName, 40, startY + 16);
        doc.fillColor('#475569').font('Helvetica').fontSize(10).text(`Patient ID: ${payment.patientId}`, 40, startY + 32);
        doc.text(`Phone: ${payment.patientPhone || 'N/A'}`, 40, startY + 46);
        doc.text(`Email: ${payment.patientEmail || 'N/A'}`, 40, startY + 60);

        // Hospital / Provider Column
        doc.fillColor('#64748b').font('Helvetica-Bold').fontSize(10).text('CONSULTING SPECIALIST:', 320, startY);
        doc.fillColor('#0f172a').font('Helvetica-Bold').fontSize(12).text(payment.doctorName, 320, startY + 16);
        doc.fillColor('#475569').font('Helvetica').fontSize(10).text(`Specialty: ${payment.doctorSpecialty}`, 320, startY + 32);
        doc.text(`Facility: MedXpert Central Hospital, Sector 12, Delhi`, 320, startY + 46);
        doc.text(`Date & Time: ${new Date(payment.paidAt || payment.createdAt).toLocaleString('en-IN')}`, 320, startY + 60);

        // Divider
        doc.rect(40, startY + 85, doc.page.width - 80, 1).fill('#e2e8f0');

        // Invoice Items Table Header
        const tableTop = startY + 105;
        doc.rect(40, tableTop, doc.page.width - 80, 26).fill('#f8fafc');
        doc.fillColor('#334155').font('Helvetica-Bold').fontSize(10);
        doc.text('DESCRIPTION / SERVICE', 50, tableTop + 8);
        doc.text('TYPE', 260, tableTop + 8);
        doc.text('STATUS', 360, tableTop + 8);
        doc.text('AMOUNT (INR)', 450, tableTop + 8, { align: 'right' });

        // Item Row
        const itemRowTop = tableTop + 34;
        doc.fillColor('#0f172a').font('Helvetica').fontSize(10);
        doc.text(`Doctor Consultation Fee (${payment.doctorName})`, 50, itemRowTop);
        doc.fillColor('#64748b').text(payment.consultationType || 'Telemedicine', 260, itemRowTop);
        doc.fillColor(payment.status === 'Completed' ? '#16a34a' : '#ea580c').font('Helvetica-Bold').text(payment.status.toUpperCase(), 360, itemRowTop);
        doc.fillColor('#0f172a').font('Helvetica').text(`₹${payment.amount.toFixed(2)}`, 450, itemRowTop, { align: 'right' });

        // Table Bottom Line
        doc.rect(40, itemRowTop + 24, doc.page.width - 80, 1).fill('#e2e8f0');

        // Calculation Summary
        let sumY = itemRowTop + 35;
        doc.fillColor('#475569').font('Helvetica').fontSize(10);
        
        doc.text('Base Consultation Amount:', 320, sumY);
        doc.text(`₹${payment.amount.toFixed(2)}`, 450, sumY, { align: 'right' });
        
        sumY += 18;
        doc.text('Healthcare GST / Taxes (18%):', 320, sumY);
        doc.text(`₹${payment.taxAmount.toFixed(2)}`, 450, sumY, { align: 'right' });

        if (payment.discountAmount > 0) {
            sumY += 18;
            doc.fillColor('#16a34a').text('Special Promo Discount:', 320, sumY);
            doc.text(`- ₹${payment.discountAmount.toFixed(2)}`, 450, sumY, { align: 'right' });
        }

        sumY += 24;
        // Total Box
        doc.rect(310, sumY - 6, doc.page.width - 350, 32).fill('#f1f5f9');
        doc.fillColor('#071120').font('Helvetica-Bold').fontSize(12);
        doc.text('TOTAL PAID:', 320, sumY + 3);
        doc.fillColor('#ff6b2c').fontSize(14).text(`₹${payment.totalAmount.toFixed(2)}`, 450, sumY + 2, { align: 'right' });

        // Payment Details Footer Box
        const footerBoxY = sumY + 50;
        doc.rect(40, footerBoxY, doc.page.width - 80, 80).fill('#f8fafc').stroke('#cbd5e1');

        doc.fillColor('#334155').font('Helvetica-Bold').fontSize(10).text('TRANSACTION VERIFICATION & DETAILS', 55, footerBoxY + 12);
        doc.fillColor('#475569').font('Helvetica').fontSize(9);
        doc.text(`Payment Mode: ${payment.method} (${payment.paymentGateway})`, 55, footerBoxY + 30);
        doc.text(`Transaction Reference: ${payment.transactionId || 'N/A'}`, 55, footerBoxY + 44);
        doc.text(`Order ID: ${payment.orderId}`, 55, footerBoxY + 58);

        // Embed QR Code in PDF
        doc.image(qrImageBuffer, doc.page.width - 130, footerBoxY + 10, { width: 60 });

        // Legal & Hospital Seal Note
        doc.fillColor('#94a3b8').fontSize(8).text(
            'This is a computer-generated tax invoice and receipt for healthcare services provided by MedXpert Healthcare. No signature required.',
            40,
            doc.page.height - 40,
            { align: 'center', width: doc.page.width - 80 }
        );

        doc.end();
    } catch (error) {
        console.error("PDF Receipt Generation Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Process refund for an appointment payment
// @route   POST /api/payments/:id/refund
// @access  Admin / Doctor
export const processRefund = async (req, res) => {
    try {
        const { reason = "Appointment cancelled" } = req.body;
        const payment = await Payment.findOne({
            $or: [
                { paymentId: req.params.id },
                { orderId: req.params.id },
                { transactionId: req.params.id }
            ]
        });

        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment not found" });
        }

        if (payment.status === "Refunded") {
            return res.status(400).json({ success: false, message: "Payment has already been refunded" });
        }

        payment.status = "Refunded";
        payment.refundedAt = new Date();
        payment.refundReason = reason;
        await payment.save();

        if (payment.appointmentId) {
            await Appointment.findOneAndUpdate(
                { id: payment.appointmentId },
                { paymentStatus: "Refunded", status: "Cancelled" }
            );
        }

        await addLog("Admin", `Refunded ₹${payment.totalAmount} for payment ${payment.paymentId} (Reason: ${reason})`);

        broadcastGlobalEvent({
            type: 'db-sync',
            entity: 'payment',
            action: 'refunded',
            paymentId: payment.paymentId,
            message: `Refund issued: ₹${payment.totalAmount} to ${payment.patientName}`
        });

        res.json({ success: true, message: "Refund processed successfully", payment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Admin financial analytics & revenue breakdown
// @route   GET /api/payments/admin/analytics
// @access  Admin
export const getAdminPaymentAnalytics = async (req, res) => {
    try {
        const payments = await Payment.find({ status: "Completed" });
        
        const totalRevenue = payments.reduce((acc, p) => acc + (p.totalAmount || 0), 0);
        const totalTransactions = payments.length;

        // Today's collection
        const todayStr = new Date().toISOString().split("T")[0];
        const todayPayments = payments.filter(p => p.paidAt && p.paidAt.toISOString().startsWith(todayStr));
        const todayRevenue = todayPayments.reduce((acc, p) => acc + (p.totalAmount || 0), 0);

        // Payment method breakdown
        const methodBreakdown = {
            UPI: payments.filter(p => p.method === "UPI").length,
            Card: payments.filter(p => p.method === "Card").length,
            NetBanking: payments.filter(p => p.method === "NetBanking").length,
            Wallet: payments.filter(p => p.method === "Wallet").length
        };

        const recentTransactions = await Payment.find({})
            .sort({ createdAt: -1 })
            .limit(10);

        res.json({
            success: true,
            analytics: {
                totalRevenue,
                todayRevenue,
                totalTransactions,
                todayTransactions: todayPayments.length,
                methodBreakdown,
                recentTransactions
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
