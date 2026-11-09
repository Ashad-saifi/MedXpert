import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    paymentId: {
        type: String,
        required: true,
        unique: true
    },
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    transactionId: {
        type: String,
        default: ""
    },
    receiptNumber: {
        type: String,
        required: true
    },
    appointmentId: {
        type: String,
        default: ""
    },
    appointment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Appointment"
    },
    patientId: {
        type: String,
        required: true
    },
    patientName: {
        type: String,
        required: true
    },
    patientEmail: {
        type: String,
        default: ""
    },
    patientPhone: {
        type: String,
        default: ""
    },
    doctorId: {
        type: String,
        default: ""
    },
    doctorName: {
        type: String,
        default: ""
    },
    doctorSpecialty: {
        type: String,
        default: ""
    },
    consultationType: {
        type: String,
        default: "Video Consultation"
    },
    amount: {
        type: Number,
        required: true
    },
    taxAmount: {
        type: Number,
        default: 0
    },
    discountAmount: {
        type: Number,
        default: 0
    },
    totalAmount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: "INR"
    },
    method: {
        type: String,
        enum: ["UPI", "Card", "NetBanking", "Wallet", "Cash", "Gateway_Simulated"],
        default: "UPI"
    },
    paymentGateway: {
        type: String,
        enum: ["MedXpertPay", "Razorpay", "Stripe", "Manual"],
        default: "MedXpertPay"
    },
    status: {
        type: String,
        enum: ["Created", "Processing", "Completed", "Failed", "Refunded"],
        default: "Created"
    },
    cardDetails: {
        brand: { type: String, default: "" },
        last4: { type: String, default: "" },
        holderName: { type: String, default: "" }
    },
    upiDetails: {
        vpa: { type: String, default: "" },
        app: { type: String, default: "" }
    },
    gatewayResponse: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    notes: {
        type: String,
        default: "Doctor Consultation Fee"
    },
    paidAt: {
        type: Date
    },
    refundedAt: {
        type: Date
    },
    refundReason: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

export default mongoose.model("Payment", paymentSchema);
