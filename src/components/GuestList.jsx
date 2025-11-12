// src/components/GuestList.jsx
import React from 'react';
import GuestItem from './GuestItem';

export default function GuestList({ guests, emptyMessage = 'No guests.' }) {
  if (!guests || !Array.isArray(guests)) return null;

  if (guests.length === 0) {
    return (
      <div style={{ marginTop: 8, padding: 12, borderRadius: 8, border: '1px dashed #e5e7eb' }}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div style={{ marginTop: 8, display: 'grid', gap: 8 }}>
      {guests.map((guest) => (
        <GuestItem key={guest.id} guest={guest} />
      ))}
    </div>
  );
}
