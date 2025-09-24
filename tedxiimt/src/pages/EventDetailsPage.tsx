import React, { useState } from 'react';

const schedule = [
  { time: '09:00', title: 'Registration & Breakfast', type: 'Community' },
  { time: '10:00', title: 'Opening & Welcome', type: 'Main Stage' },
  { time: '10:20', title: 'Talk 1: AI for Humanity', type: 'Talk' },
  { time: '10:45', title: 'Talk 2: Cities that Heal', type: 'Talk' },
  { time: '11:15', title: 'Coffee Break', type: 'Break' },
  { time: '11:35', title: 'Performance: Voices in Motion', type: 'Performance' },
  { time: '12:10', title: 'Talk 3: Failure as Fuel', type: 'Talk' },
  { time: '12:40', title: 'Lunch & Networking', type: 'Community' },
  { time: '14:00', title: 'Talk 4: Micro-acts of Courage', type: 'Talk' },
  { time: '14:30', title: 'Interactive Lab: Build-a-World', type: 'Workshop' },
  { time: '15:30', title: 'Break', type: 'Break' },
  { time: '15:45', title: 'Talk 5: The Future of Learning', type: 'Talk' },
  { time: '16:30', title: 'Closing Remarks', type: 'Main Stage' },
];

export default function EventDetailsPage() {
  const [showAll, setShowAll] = useState(false);

  const displayedSchedule = showAll ? schedule : schedule.slice(0, 4);

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      {/* Timeline/Schedule Section */}
      <section className="py-20 h-[calc(100vh-68px)]">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">Event Schedule</h1>
          <p className="mt-4 text-white/70">Plan your day with talks, performances, and time to connect.</p>
          <div className="mt-8 space-y-8 relative before:absolute before:left-3 before:h-full before:w-0.5 before:bg-white/20">
            {displayedSchedule.map((item, idx) => (
              <div key={idx} className={`relative flex items-center ${idx < displayedSchedule.length - 1 ? 'pb-6 mb-6 border-b border-white/10' : ''}`}>
                <div className="w-3 h-3 rounded-full bg-rose-600 absolute -left-1.5 z-10" />
                <div className="ml-8 flex-1 flex flex-col md:flex-row items-start md:items-center justify-between py-2">
                  <div className="text-white/80 font-mono text-sm mb-2 md:mb-0 w-20 flex-shrink-0">{item.time}</div>
                  <div className="mx-0 md:mx-4 flex-1">
                    <div className="font-semibold text-lg">{item.title}</div>
                    <div className="text-xs text-white/60">{item.type}</div>
                  </div>
                  <button className="text-xs px-3 py-1 bg-white/10 hover:bg-white/20 rounded-md mt-3 md:mt-0">Add to Calendar</button>
                </div>
              </div>
            ))}
          </div>
          {!showAll && schedule.length > 4 && (
            <div className="text-center mt-10">
              <button
                onClick={() => setShowAll(true)}
                className="px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold"
              >
                View More
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Venue Section */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">Venue</h1>
          <p className="mt-4 text-white/70 max-w-2xl">IIMT University Auditorium, Meerut. Designed for clarity and comfort, equipped with modern AV and accessible seating.</p>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold">Getting Here</h3>
              <p className="text-white/70 text-sm mt-2">Metro: Nearest Metro Station XYZ. Bus routes 12, 18. Parking available at the East Gate.</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold">Accessibility</h3>
              <p className="text-white/70 text-sm mt-2">Wheelchair access, assistive listening, reserved seating—contact us for any additional support.</p>
            </div>
          </div>
          <div className="mt-10 glass rounded-2xl overflow-hidden">
            <iframe title="map" className="w-full h-80" src="https://maps.google.com/maps?q=IIMT%20University%20Meerut&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe>
          </div>
        </div>
      </section>

      {/* Tickets Section */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">Tickets</h1>
          <p className="mt-4 text-white/70 max-w-2xl">Reserve your seat at TEDxIIMT. Limited spots available.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {tiers.map((t) => (
              <div key={t.id} className="glass rounded-2xl p-6">
                <div className="text-sm text-white/60">{t.name}</div>
                <div className="text-3xl font-extrabold mt-2 text-rose-400">{t.price}</div>
                <ul className="mt-4 text-sm text-white/80 space-y-2 list-disc list-inside">
                  {t.perks.map((p, i) => (<li key={i}>{p}</li>))}
                </ul>
                <button className="mt-6 w-full px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500">Get Ticket</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const tiers = [
  { id: 'early', name: 'Early Bird', price: '₹499', perks: ['Main Stage Access', 'Coffee Breaks', 'Digital Swag'] },
  { id: 'standard', name: 'Standard', price: '₹799', perks: ['Main Stage Access', 'Lunch Voucher', 'Community Lab'] },
  { id: 'vip', name: 'VIP', price: '₹1499', perks: ['Priority Seating', 'Speaker Meet & Greet', 'VIP Lounge'] },
];
