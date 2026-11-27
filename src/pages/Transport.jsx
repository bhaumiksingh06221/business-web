import React, { useState } from 'react';
import { Car, Users, CheckCircle, Phone, ChevronRight, Shield, MapPin, Star } from 'lucide-react';
import { TRANSPORT_FLEET } from '../data/detailedData';
import Login from './Login';

const ROUTES = [
  { from: 'Delhi', to: 'Manali', km: '572 km', time: '12–14 hrs', price: '₹8,500' },
  { from: 'Delhi', to: 'Shimla', km: '342 km', time: '7–8 hrs', price: '₹5,200' },
  { from: 'Delhi', to: 'Rishikesh', km: '235 km', time: '5–6 hrs', price: '₹4,000' },
  { from: 'Chandigarh', to: 'Manali', km: '310 km', time: '7–8 hrs', price: '₹5,800' },
  { from: 'Chandigarh', to: 'Spiti via Atal Tunnel', km: '405 km', time: '10–12 hrs', price: '₹7,500' },
  { from: 'Dehradun', to: 'Kedarnath Base (Gaurikund)', km: '241 km', time: '7–9 hrs', price: '₹5,500' },
  { from: 'Nainital', to: 'Corbett Safari Gate', km: '64 km', time: '1.5 hrs', price: '₹1,400' },
  { from: 'Bhuntar Airport', to: 'Jibhi / Tirthan', km: '65 km', time: '1.5 hrs', price: '₹1,800' },
];

export default function Transport() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [booked, setBooked] = useState(null);

  const handleBook = (vehicle) => {
    setBooked(vehicle);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <div
        className="relative bg-slate-900 text-white py-20"
        style={{ backgroundImage: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Our Fleet</span>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">
            Transport &amp; Vehicle Hire
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm leading-relaxed">
            GPS-tracked, insured hill-specialist vehicles with experienced mountain drivers for Himachal Pradesh
            &amp; Uttarakhand. Doorstep pickup from Delhi, Chandigarh &amp; Dehradun.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              { icon: Shield, text: 'Fully Insured & Registered' },
              { icon: CheckCircle, text: 'Experienced Hill Drivers' },
              { icon: MapPin, text: 'GPS Tracked 24×7' },
              { icon: Star, text: '4.9★ Traveller Rating' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm bg-white/10 px-4 py-2 rounded-full">
                <Icon className="w-4 h-4 text-[#e6513b]" />
                <span className="font-semibold">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fleet Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Available Vehicles</span>
          <h2 className="text-3xl font-black text-slate-900 mt-1">Choose Your Ride</h2>
          <p className="text-sm text-slate-500 mt-1">All-inclusive rate · No hidden tolls or driver bata</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRANSPORT_FLEET.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Vehicle Image */}
              <div className="relative h-52 overflow-hidden">
                <img src={v.image} alt={v.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span className="text-white font-black text-xl drop-shadow-lg">{v.name}</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 flex-1 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Users className="w-4 h-4 text-[#e6513b]" />
                  <span>{v.capacity}</span>
                </div>

                <p className="text-xs text-slate-500 italic">
                  <span className="font-semibold text-slate-700">Ideal for:</span> {v.idealFor}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2">
                  {v.features.map((f) => (
                    <div key={f} className="flex items-start gap-1.5 text-xs text-slate-700">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Price + Book */}
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-slate-900">₹{v.pricePerDay.toLocaleString('en-IN')}</span>
                      <span className="text-xs text-slate-400">/ day</span>
                    </div>
                    <span className="text-[11px] text-slate-400">All-inclusive · Fuel + Driver</span>
                  </div>
                  <button
                    onClick={() => handleBook(v)}
                    className="px-5 py-2.5 bg-[#e6513b] hover:bg-[#c9402c] text-white text-sm font-bold rounded-xl transition-colors shadow flex items-center gap-2"
                  >
                    Book Vehicle
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Routes */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Popular Routes</span>
            <h2 className="text-3xl font-black text-slate-900 mt-1">Fixed-Rate Packages</h2>
            <p className="text-sm text-slate-500 mt-1">One-way &amp; round-trip rates with experienced hill drivers</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  {['From', 'To', 'Distance', 'Est. Time', 'Starting Price', 'Book'].map((h) => (
                    <th key={h} className="px-5 py-4 text-left text-xs font-bold tracking-wider uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ROUTES.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4 font-semibold text-slate-900">{r.from}</td>
                    <td className="px-5 py-4 text-slate-700">{r.to}</td>
                    <td className="px-5 py-4 text-slate-500">{r.km}</td>
                    <td className="px-5 py-4 text-slate-500">{r.time}</td>
                    <td className="px-5 py-4 font-black text-[#e6513b]">{r.price}</td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setLoginOpen(true)}
                        className="px-3 py-1.5 bg-[#e6513b] hover:bg-[#c9402c] text-white text-xs font-bold rounded-lg transition-colors"
                      >
                        Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-[#e6513b] py-14">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-black">Need a Custom Route or Outstation Package?</h2>
          <p className="mt-3 text-white/80 text-sm">
            Custom multi-day circuits, airport transfers, group bookings, and Char Dham yatra logistics — we handle everything.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 bg-white text-[#e6513b] font-bold px-8 py-3 rounded-xl hover:bg-slate-100 transition-colors shadow text-sm"
            >
              <Phone className="w-4 h-4" />
              Call: +91 98765 43210
            </a>
            <button
              onClick={() => setLoginOpen(true)}
              className="flex items-center gap-2 bg-white/15 text-white border border-white/30 font-bold px-8 py-3 rounded-xl hover:bg-white/25 transition-colors text-sm"
            >
              Request a Quote
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Book Modal */}
      {booked && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setBooked(null)}>
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-black text-slate-900 mb-1">Book: {booked.name}</h2>
            <p className="text-xs text-slate-500 mb-6">{booked.capacity}</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                <input type="text" placeholder="Full name on ID" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#e6513b]" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#e6513b]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pickup Date</label>
                  <input type="date" className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#e6513b]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Days</label>
                  <input type="number" min={1} defaultValue={2} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#e6513b]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pickup Location</label>
                <input type="text" placeholder="City / Airport / Station" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#e6513b]" />
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-xl flex items-center justify-between">
              <span className="text-sm text-slate-700 font-semibold">Estimated Rate</span>
              <span className="text-lg font-black text-[#e6513b]">₹{booked.pricePerDay.toLocaleString('en-IN')}/day</span>
            </div>

            <button
              className="mt-4 w-full bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold py-3 rounded-xl transition-colors text-sm"
              onClick={() => { setBooked(null); alert('Booking request sent! Our team will contact you within 2 hours.'); }}
            >
              Confirm Enquiry
            </button>
            <button onClick={() => setBooked(null)} className="mt-2 w-full text-slate-500 text-xs py-2 hover:text-slate-700 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {loginOpen && <Login onClose={() => setLoginOpen(false)} />}
    </div>
  );
}
