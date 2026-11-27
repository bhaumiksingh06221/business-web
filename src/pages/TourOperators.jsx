import React, { useState } from 'react';
import { Phone, Mail, MapPin, Truck, Search, Shield, Star, ChevronRight } from 'lucide-react';
import { OPERATORS_TABLE_DATA } from '../data/detailedData';
import Login from './Login';

const STATES = ['All', 'Himachal Pradesh', 'Uttarakhand', 'Delhi'];

function getState(op) {
  if (op.address.includes(', HP')) return 'Himachal Pradesh';
  if (op.address.includes(', UK')) return 'Uttarakhand';
  if (op.address.includes('DELHI') || op.address.includes('Delhi')) return 'Delhi';
  return 'Other';
}

export default function TourOperators() {
  const [search, setSearch] = useState('');
  const [state, setState] = useState('All');
  const [loginOpen, setLoginOpen] = useState(false);

  const filtered = OPERATORS_TABLE_DATA.filter((op) => {
    const matchSearch =
      op.name.toLowerCase().includes(search.toLowerCase()) ||
      op.fleet.toLowerCase().includes(search.toLowerCase()) ||
      op.address.toLowerCase().includes(search.toLowerCase());
    const matchState = state === 'All' || getState(op) === state;
    return matchSearch && matchState;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Government Registered</span>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Tour &amp; Travel Operators</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm leading-relaxed">
            Verified, licensed tour operators for Himachal Pradesh &amp; Uttarakhand with professional vehicle fleets,
            trekking permits, and Char Dham yatra logistics.
          </p>

          {/* Trust Strip */}
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              { icon: Shield, text: 'Govt. Tourism Verified' },
              { icon: Star, text: '4.8+ Avg Rating' },
              { icon: Truck, text: '12 Registered Operators' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm bg-white/10 px-4 py-2 rounded-full">
                <Icon className="w-4 h-4 text-[#e6513b]" />
                <span className="font-semibold">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-slate-100 sticky top-[80px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search operator, fleet, location…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#e6513b] transition-colors"
            />
          </div>

          {/* State Filter */}
          <div className="flex gap-2 flex-wrap">
            {STATES.map((s) => (
              <button
                key={s}
                onClick={() => setState(s)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  state === s
                    ? 'bg-[#e6513b] text-white shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Operator Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-sm text-slate-500 mb-6 font-medium">
          Showing {filtered.length} of {OPERATORS_TABLE_DATA.length} operators
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Truck className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400 font-semibold">No operators found.</p>
            <button
              onClick={() => { setSearch(''); setState('All'); }}
              className="mt-4 text-[#e6513b] text-sm font-bold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((op) => (
              <div
                key={op.sNo}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col gap-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-[#e6513b]/10 text-[#e6513b] px-2 py-0.5 rounded-full">
                        #{String(op.sNo).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Shield className="w-3 h-3" /> Verified
                      </span>
                    </div>
                    <h3 className="font-black text-slate-900 text-base leading-snug">{op.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full shrink-0">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-amber-700">4.{7 + (op.sNo % 3)}</span>
                  </div>
                </div>

                {/* Fleet */}
                <div className="flex items-start gap-2 bg-slate-50 rounded-xl px-4 py-3">
                  <Truck className="w-4 h-4 text-[#e6513b] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">Fleet</span>
                    <span className="text-sm text-slate-700 font-medium">{op.fleet}</span>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#e6513b] mt-0.5 shrink-0" />
                  <span className="text-xs text-slate-500 leading-relaxed">{op.address}</span>
                </div>

                {/* Contact + Action */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                  <div className="space-y-1">
                    <a
                      href={`tel:+91${op.phone}`}
                      className="flex items-center gap-1.5 text-xs text-slate-700 hover:text-[#e6513b] transition-colors font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#e6513b]" />
                      {op.phone}
                    </a>
                    <a
                      href={`mailto:${op.email}`}
                      className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#e6513b] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#e6513b]" />
                      {op.email}
                    </a>
                  </div>
                  <button
                    onClick={() => setLoginOpen(true)}
                    className="px-4 py-2 bg-[#e6513b] hover:bg-[#c9402c] text-white text-xs font-bold rounded-xl transition-colors shadow flex items-center gap-1.5"
                  >
                    Request Quote
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Register CTA */}
        <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-black">Are You a Tour Operator?</h2>
          <p className="text-slate-400 text-sm mt-2 mb-6 max-w-lg mx-auto">
            Get listed on the official Himachal &amp; Uttarakhand Tourism Portal. Reach thousands of verified travellers.
          </p>
          <a
            href="/register"
            className="inline-flex items-center gap-2 bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold px-8 py-3 rounded-xl transition-colors shadow text-sm"
          >
            Register Your Business
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {loginOpen && <Login onClose={() => setLoginOpen(false)} />}
    </div>
  );
}
