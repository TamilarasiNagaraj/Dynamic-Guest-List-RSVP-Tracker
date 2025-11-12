// src/components/GuestItem.jsx
import React from 'react';

export default function GuestItem({ guest }) {
  // Gate: defensive check
  if (!guest) return null;

  const container = {
    padding: 10,
    borderRadius: 8,
    border: '1px solid #e6e7eb',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#fff',
  };

  // Ternary: status tag based on hasResponded
  const status = guest.hasResponded ? 'RSVP Confirmed' : 'Awaiting Response';

  return (
    <div style={container}>
      <div>
        <div style={{ fontWeight: 700 }}>{guest.name}</div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 13, color: guest.hasResponded ? '#065f46' : '#9a3412', fontWeight: 700 }}>
          {status}
        </div>
      </div>
    </div>
  );
}
