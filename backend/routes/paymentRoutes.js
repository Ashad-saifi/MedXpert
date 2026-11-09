import express from "express";
import {
    createPaymentOrder,
    verifyPayment,
    getPaymentHistory,
    getPaymentById,
    downloadReceiptPdf,
    processRefund,
    getAdminPaymentAnalytics
} from "../controllers/paymentController.js";

const router = express.Router();

// POST initiate payment order
router.post("/create-order", createPaymentOrder);

// POST verify and complete payment
router.post("/verify", verifyPayment);

// GET payment history (with query params: patientId, doctorId, limit)
router.get("/history", getPaymentHistory);

// GET admin payment analytics
router.get("/admin/analytics", getAdminPaymentAnalytics);

// GET payment receipt / invoice PDF
router.get("/:id/receipt", downloadReceiptPdf);

// POST refund payment
router.post("/:id/refund", processRefund);

// GET single payment details
router.get("/:id", getPaymentById);

export default router;
