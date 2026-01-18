import React, { useState, useEffect } from "react";
import axios from "axios";
import Seat from "./Seat";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [seats, setSeats] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [stats, setStats] = useState({ available: 0, locked: 0, booked: 0 });
  const [loading, setLoading] = useState(false);

  // Example IDs - in a real app, these come from URL params or Auth
  const showId = "show_67890";
  const userId = "user_12345";

  // --- EVENT HANDLER: Fetch Data ---
  const refreshData = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/seats/${showId}`);
      setSeats(data.seats);
      setStats(data.stats);
    } catch (err) {
      console.error("Error fetching seat data:", err);
    }
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 5000); // Polling for updates
    return () => clearInterval(interval);
  }, []);

  // --- EVENT HANDLER: Clicking a Seat ---
  const handleSeatClick = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // --- EVENT HANDLER: Hold Seats (Temporary) ---
  const holdSeats = async () => {
    if (selectedIds.length === 0) return;
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/seats/hold`, {
        showId,
        seatIds: selectedIds,
        userId,
      });
      alert("Seats are held for 5 minutes. Please confirm booking.");
      refreshData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to hold seats");
      setSelectedIds([]); // Clear selection if failed
    } finally {
      setLoading(false);
    }
  };

  // --- EVENT HANDLER: Confirm Booking (Final) ---
  const confirmBooking = async () => {
    if (selectedIds.length === 0) return;
    try {
      await axios.post(`${API_BASE}/seats/confirm`, {
        showId,
        seatIds: selectedIds,
        idempotencyKey: `book_${Date.now()}`, 
      });
      alert("Tickets Booked Successfully!");
      setSelectedIds([]);
      refreshData();
    } catch (err) {
      alert("Booking failed. Your hold may have expired.");
    }
  };

  

  return (
    <div className="container">
      <h2>Movie Seat Booking</h2>

      {/* Dashboard Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-value">{stats.available}</span>
          <span className="stat-label">Available</span>
        </div>
        <div className="stat-card">
          <span className="stat-value text-warning">{stats.locked}</span>
          <span className="stat-label">Held</span>
        </div>
        <div className="stat-card">
          <span className="stat-value text-info">{selectedIds.length}</span>
          <span className="stat-label">Selected</span>
        </div>
      </div>

      <div className="screen-wrapper">
        <div className="screen"></div>
        <div className="screen-label">SCREEN</div>
      </div>

      {/* Seat Grid with logic */}
      <div className="seat-grid">
        {seats.map((seat) => (
          <Seat
            key={seat._id}
            seat={seat}
            isSelected={selectedIds.includes(seat._id)}
            onToggle={handleSeatClick}
          />
        ))}
      </div>

      <div className="btn-group">
        <button 
          className="secondary-btn" 
          onClick={holdSeats} 
          disabled={selectedIds.length === 0 || loading}
        >
          {loading ? "HOLDING..." : "HOLD SEATS"}
        </button>
        <button 
          className="primary-btn" 
          onClick={confirmBooking} 
          disabled={selectedIds.length === 0}
        >
          CONFIRM BOOKING
        </button>
      </div>
    </div>
  );
}

export default App;