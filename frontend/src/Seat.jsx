import React from 'react';

const Seat = ({ seat, isSelected, onToggle }) => {
  // Logic to determine real-time status
  const isExpired = seat.lockedUntil && new Date(seat.lockedUntil) < new Date();
  const effectiveStatus = isExpired ? 'AVAILABLE' : seat.status;

  const getStatusColor = () => {
    if (effectiveStatus === 'BOOKED') return 'bg-red-500 cursor-not-allowed';
    if (effectiveStatus === 'LOCKED') return 'bg-yellow-500 cursor-wait';
    if (isSelected) return 'bg-blue-600 text-white';
    return 'bg-gray-200 hover:bg-gray-300';
  };

  return (
    <button
      disabled={effectiveStatus === 'BOOKED' || (effectiveStatus === 'LOCKED' && !isSelected)}
      onClick={() => onToggle(seat._id)}
      className={`w-12 h-12 m-1 rounded-t-lg transition-colors border-b-4 border-gray-400 font-bold text-xs ${getStatusColor()}`}
    >
      {seat.seatNumber}
    </button>
  );
};

export default Seat;