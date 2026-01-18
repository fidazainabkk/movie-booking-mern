const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
    showId: { type: String, required: true },
    seatNumber: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['AVAILABLE', 'LOCKED', 'BOOKED'], 
        default: 'AVAILABLE' 
    },
    lockedUntil: { type: Date, default: null } // Handles the 5-minute hold
});

module.exports = mongoose.model('seats', seatSchema);