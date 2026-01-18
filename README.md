                                                        🎬 Movie Seat Booking System 
                                                  ---------------------------------------

A robust full-stack MERN (MongoDB, Express, React, Node.js) application designed to handle real-time seat reservations with high concurrency.

Key Features
1. Interactive Seat Map: Visual representation of 50 seats with real-time status updates.
2. Smart Hold System: Users can temporarily hold seats for 5 minutes during the selection process.
3. Live Statistics: Dashboard showing current Available, Held, and Booked seat counts.
4. Responsive Design: A modern, dark-themed UI built for a premium user experience.

Key Technical Solutions
------------------------

Simultaneous Booking:
    -> Uses 'MongoDB atomic updates' to ensure no two users can hold the same seat at once.

Incomplete Bookings:
   -> Implemented a 5-minute 'lockedUntil' timestamp logic. Expired holds automatically become available again without manual cleanup, solving the "abandoned cart" problem.

System Resilience:
   -> Seat states and timers are stored in the database, ensuring holds persist even if the system restarts or the user refreshes their browser.


Assumptions & Limitations :-
----------------------------

Assumptions: It is assumed that the client's system clock is relatively synchronized with the server's clock for the countdown timer to appear accurate.

Limitations: 
-> Polling: This version uses 5-second polling to update availability. In a massive production environment, WebSockets (Socket.io) would be preferred for "push" updates.

-> User Auth: To stay within the project scope, user authentication is not implemented; seats are held based on session-specific selections.



 =>  How to Run :-
 -----------------


1.Prerequisites :
-----------------
   -> Node.js installed
   -> MongoDB Compass or Atlas connection string


2.Setup Backend :
-----------------
cd backend
npm install
node index.js


3.Setup Frontend :
------------------
cd frontend
npm install
npm run dev