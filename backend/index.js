require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Seat = require('./models/seatModel');

const app = express();
app.use(cors());
app.use(express.json());

const connectionString = process.env.DATABASE || "mongodb://localhost:27017/movie_booking";
mongoose.connect(connectionString).then(() => {
    console.log("✅ MongoDB Connected Successfully");
    seedDatabase(); 
}).catch(err => console.log("❌ Connection Failed", err));

async function seedDatabase() {
    const count = await Seat.countDocuments();
    if (count === 0) {
        const initialSeats = [];
        for (let i = 1; i <= 50; i++) {
            // FIX: Match the ID used in your App.jsx
            initialSeats.push({ showId: "show_67890", 
                seatNumber: `S${i}`, 
                status: "AVAILABLE" 
            });
        }
        await Seat.insertMany(initialSeats);
        console.log("🌱 Database Seeded with 50 Seats");
    }
}

// GET: Fetch Seats & Stats
app.get('/api/seats/:showId', async (req, res) => {
    try {
        const { showId } = req.params;
        const seats = await Seat.find({ showId });
        const now = new Date();

        const stats = {
            available: seats.filter(s => s.status === 'AVAILABLE' || (s.status === 'LOCKED' && s.lockedUntil < now)).length,
            locked: seats.filter(s => s.status === 'LOCKED' && s.lockedUntil > now).length,
            booked: seats.filter(s => s.status === 'BOOKED').length
        };

        res.json({ seats, stats });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// POST: Hold Seats
app.post('/api/seats/hold', async (req, res) => {
    const { seatIds, showId, userId } = req.body;
    const lockTime = new Date(Date.now() + 5 * 60 * 1000); 

    try {
        const result = await Seat.updateMany(
            { _id: { $in: seatIds }, status: 'AVAILABLE' },
            { $set: { status: 'LOCKED', lockedUntil: lockTime, userId: userId } }
        );
        
        if (result.modifiedCount > 0) {
            res.json({ message: "Seats held successfully" });
        } else {
            res.status(400).json({ message: "Seats already taken or unavailable" });
        }
    } catch (err) {
        res.status(500).json({ message: "Hold failed" });
    }
});

// NEW POST: Confirm Booking (This makes the Red color appear)
app.post('/api/seats/confirm', async (req, res) => {
    const { seatIds, showId } = req.body;
    try {
        const result = await Seat.updateMany(
            { _id: { $in: seatIds }, showId: showId, status: 'LOCKED' },
            { $set: { status: 'BOOKED', lockedUntil: null } }
        );
        if (result.modifiedCount > 0) {
            res.json({ message: "Tickets Booked Successfully!" });
        } else {
            res.status(400).json({ message: "Booking failed. Hold expired." });
        }
    } catch (err) {
        res.status(500).json({ message: "Confirm failed" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));