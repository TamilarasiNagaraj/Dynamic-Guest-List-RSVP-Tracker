// src/RSVPTracker.jsx
import React from 'react';
import GuestList from './components/GuestList';

export default function RSVPTracker() {
  // sample guest data
  const guests = [
    { id: 'g1', name: 'Anu', isAttending: true,  hasResponded: true },
    { id: 'g2', name: 'Suresh', isAttending: true,  hasResponded: false },
    { id: 'g3', name: 'Priya', isAttending: false, hasResponded: true },
    { id: 'g4', name: 'Ramesh', isAttending: true,  hasResponded: true },
    { id: 'g5', name: 'Kavitha', isAttending: false, hasResponded: false },
    { id: 'g6', name: 'Mani', isAttending: true,  hasResponded: false },
    { id: 'g7', name: 'Latha', isAttending: false, hasResponded: true },
    { id: 'g8', name: 'Vikram', isAttending: true,  hasResponded: true },
    { id: 'g9', name: 'Deepa', isAttending: false, hasResponded: false },
    { id: 'g10', name: 'Arun', isAttending: true, hasResponded: false },
  ];

  // filtered arrays
  const attendingGuests = guests.filter((g) => g.isAttending);
  const notAttendingGuests = guests.filter((g) => !g.isAttending);

  // non-responders across all guests
  const nonResponders = guests.filter((g) => !g.hasResponded);

  // threshold to show the Non-Responders list
  const NON_RESPONDER_THRESHOLD = 5;

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif', maxWidth: 800, margin: '0 auto' }}>
      <h1>RSVP Tracker</h1>

      {/* Logical AND summary: show only if > 0 */}
      {attendingGuests.length > 0 && (
        <div style={{ marginTop: 8, padding: 10, background: '#ecfeff', borderRadius: 8 }}>
          <strong>{attendingGuests.length}</strong> guests are coming!
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
        {/* Attending list */}
        <div>
          <h3>Attending</h3>
          <GuestList guests={attendingGuests} emptyMessage="No RSVPs yet!" />
        </div>

        {/* Not attending list */}
        <div>
          <h3>Not Attending</h3>
          <GuestList guests={notAttendingGuests} emptyMessage="No one declined yet." />
        </div>
      </div>

      {/* Non-Responders panel — only show when count > threshold */}
      {nonResponders.length > NON_RESPONDER_THRESHOLD && (
        <div style={{ marginTop: 20 }}>
          <h3>Non-Responders ({nonResponders.length})</h3>
          <div style={{ padding: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}>
            <ul style={{ margin: 0, paddingLeft: 16 }}>
              {nonResponders.map((g) => (
                <li key={g.id}>{g.name}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
