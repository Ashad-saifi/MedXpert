import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    profileImage: {
        type: String,
        default: ""
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    gender: {
        type: String
    },
    specialty: {
        type: String,
        required: true
    },
    exp: {
        type: String,
        required: true
    },
    fee: {
        type: String,
        required: true
    },
    license: {
        type: String,
        required: true
    },
    hospital: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        default: 5.0
    },
    status: {
        type: String,
        default: "Active"
    },
    availability: {
        type: String,
        default: "Available Today"
    },
    scheduleMonFri: {
        type: String,
        default: "9:00 AM – 5:00 PM"
    },
    scheduleSat: {
        type: String,
        default: "9:00 AM – 1:00 PM"
    },
    scheduleSun: {
        type: String,
        default: "Off"
    },
    degree: {
        type: String,
        default: "MBBS, MD"
    },
    consultationsCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

export default mongoose.model("Doctor", doctorSchema);
