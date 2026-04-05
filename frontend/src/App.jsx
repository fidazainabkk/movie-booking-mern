import React, { useState, useEffect } from "react";
import axios from "axios";
import Seat from "./Seat";
import Login from "./Login";
import Register from "./Register";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [view, setView] = useState("login"); 
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);
  const [seats, setSeats] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [stats, setStats] = useState({ available: 0, locked: 0, booked: 0 });
  const [loading, setLoading] = useState(false);

  const showId = "show_67890";

  // --- 1. AUTH HANDLERS ---
  const handleLoginSuccess = (id) => {
    setUserId(id);
    localStorage.setItem('userId', id); // Save for refresh
    setView("booking");
  };

  const handleLogout = () => {
    localStorage.clear();
    setUserId(null);
    setView("login");
  };

  // --- 2. SEAT LOGIC ---
  const refreshData = async () => {
    if (view !== "booking") return;
    try {
      const { data } = await axios.get(`${API_BASE}/seats/${showId}`);
      setSeats(data.seats || []);
      setStats(data.stats || { available: 0, locked: 0, booked: 0 });
    } catch (err) {
      console.error("Error fetching seat data:", err);
    }
  };

  useEffect(() => {
    if (view === "booking") {
      refreshData();
      const interval = setInterval(refreshData, 5000);
      return () => clearInterval(interval);
    }
  }, [view]);

  // --- 3. BOOKING HANDLERS ---
  const handleSeatClick = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const holdSeats = async () => {
    if (selectedIds.length === 0) return;
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/seats/hold`, {
        showId,
        seatIds: selectedIds,
        userId,
      });
      alert("Seats held for 5 minutes.");
      refreshData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to hold seats");
      setSelectedIds([]);
    } finally {
      setLoading(false);
    }
  };

  const confirmBooking = async () => {
    if (selectedIds.length === 0) return;
    try {
      await axios.post(`${API_BASE}/seats/confirm`, {
        showId,
        seatIds: selectedIds,
      });
      alert("Tickets Booked Successfully!");
      setSelectedIds([]);
      refreshData();
    } catch (err) {
      alert("Booking failed. Your hold may have expired.");
    }
  };

  // --- 4. CONDITIONAL RENDERING ---
  
  // Show Login Screen
  if (view === "login") {
    return (
      <Login 
        onLoginSuccess={handleLoginSuccess} 
        onSwitchToRegister={() => setView("register")} 
      />
    );
  }

  // Show Register Screen
  if (view === "register") {
    return (
      <Register 
        onSwitchToLogin={() => setView("login")} // Use the prop name expected by your Register.jsx
        onRegisterSuccess={() => setView("login")} 
      />
    );
  }

  // Show Booking Screen
  return (
    <div className="container">
      <div className="header-flex" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2>Movie Seat Booking</h2>
        <button className="secondary-btn" onClick={handleLogout}>LOGOUT</button>
      </div>

      <div className="stats-row">
        <div className="stat-card"><span className="stat-value">{stats.available}</span> Available</div>
        <div className="stat-card"><span className="stat-value text-warning">{stats.locked}</span> Held</div>
        <div className="stat-card"><span className="stat-value text-info">{selectedIds.length}</span> Selected</div>
      </div>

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
        <button className="secondary-btn" onClick={holdSeats} disabled={selectedIds.length === 0 || loading}>
          {loading ? "HOLDING..." : "HOLD SEATS"}
        </button>
        <button className="primary-btn" onClick={confirmBooking} disabled={selectedIds.length === 0}>
          CONFIRM BOOKING
        </button>
      </div>
    </div>
  );
}

export default App;






























// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Seat from "./Seat"; 
// import Login from './Login';
// import Register from './Register';
// import "./App.css";

// const API_BASE = "http://localhost:5000/api";

// function App() {
//   // 1. ALL STATES DEFINED ONCE
//   const [seats, setSeats] = useState([]);
//   const [selectedIds, setSelectedIds] = useState([]);
//   const [stats, setStats] = useState({ available: 0, locked: 0, booked: 0 });
//   const [loading, setLoading] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('userId'));
//   const [showRegister, setShowRegister] = useState(false);

//   const showId = "show_67890";
//   const userId = localStorage.getItem('userId') || "user_guest";

//   // 2. DATA FETCHING
//   const refreshData = async () => {
//     try {
//       const { data } = await axios.get(`${API_BASE}/seats/${showId}`);
//       setSeats(data.seats || []);
//       setStats(data.stats || { available: 0, locked: 0, booked: 0 });
//     } catch (err) {
//       console.error("Error fetching seat data:", err);
//     }
//   };

//   useEffect(() => {
//     if (isLoggedIn) {
//       refreshData();
//       const interval = setInterval(refreshData, 5000);
//       return () => clearInterval(interval);
//     }
//   }, [isLoggedIn]);

//   // 3. AUTH ROUTER (Login vs Register vs App)
//   if (!isLoggedIn) {
//     if (showRegister) {
//       return <Register onSwitchToLogin={() => setShowRegister(false)} />;
//     }
//     return (
//       <Login 
//         onLoginSuccess={() => setIsLoggedIn(true)} 
//         onSwitchToRegister={() => setShowRegister(true)} 
//       />
//     );
//   }


  


//   // 4. MAIN BOOKING UI
//   return (
//     <div className="container">
//       <div className="header-flex" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
//         <h2>Movie Seat Booking</h2>
//         <button className="secondary-btn" onClick={() => {localStorage.clear(); setIsLoggedIn(false);}}>
//           LOGOUT
//         </button>
//       </div>

//       <div className="stats-row">
//         <div className="stat-card"><span className="stat-value">{stats.available}</span> Available</div>
//         <div className="stat-card"><span className="stat-value text-info">{selectedIds.length}</span> Selected</div>
//       </div>

//       <div className="seat-grid">
//         {seats.map((seat) => (
//           <Seat
//             key={seat._id}
//             seat={seat}
//             isSelected={selectedIds.includes(seat._id)}
//             onToggle={(id) => setSelectedIds(prev => 
//               prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
//             )}
//           />
//         ))}
//       </div>

//       <div className="btn-group">
//         <button className="primary-btn" disabled={selectedIds.length === 0}>
//           CONFIRM BOOKING
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;