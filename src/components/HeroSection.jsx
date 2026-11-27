import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronDown, MapPin, Calendar, Users, Compass } from 'lucide-react';
import { HERO_SLIDES, WHATS_NEW_TICKER, DESTINATIONS_LIST } from '../data/travelData';

export default function HeroSection({ onSearch }) {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [searchType, setSearchType] = useState('tour'); // tour | hotels
  const [destination, setDestination] = useState('');
  const [state, setState] = useState('All');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [ticker, setTicker] = useState(0);

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance ticker
  useEffect(() => {
    const t = setInterval(() => {
      setTicker(c => (c + 1) % WHATS_NEW_TICKER.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <div className="relative">
      {/* ===== FULLSCREEN HERO ===== */}
      <div className="relative h-[90vh] min-h-[600px] overflow-hidden">
        {/* Background Slides */}
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/70" />
          </div>
        ))}

        {/* Slide Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-white w-7' : 'bg-white/50'}`}
            />
          ))}
        </div>

        {/* Hero Text */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4 pb-20">
          <span className="text-sm font-medium tracking-widest uppercase text-[#f9b234] mb-3">
            {slide.tag}
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none uppercase">
            {slide.title}
          </h1>
          <p className="mt-3 text-2xl sm:text-3xl font-light italic text-white/90">
            {slide.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              to="/hotels"
              className="px-7 py-3 bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold rounded-full shadow-lg transition-all text-sm"
            >
              Explore Packages
            </Link>
            <Link
              to="/destinations"
              className="px-7 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold rounded-full border border-white/40 transition-all text-sm"
            >
              View Destinations
            </Link>
          </div>
        </div>
      </div>

      {/* ===== SEARCH BAR (floats over hero bottom) ===== */}
      <div className="relative -mt-16 max-w-5xl mx-auto px-4 z-20">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
          {/* Tab Toggle */}
          <div className="flex border-b border-slate-100">
            <button
              onClick={() => setSearchType('tour')}
              className={`flex-1 py-3 text-sm font-bold transition-colors ${
                searchType === 'tour'
                  ? 'bg-[#e6513b] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              🏔️ Tour Packages
            </button>
            <button
              onClick={() => setSearchType('hotels')}
              className={`flex-1 py-3 text-sm font-bold transition-colors ${
                searchType === 'hotels'
                  ? 'bg-[#e6513b] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              🏡 Hotels & Stays
            </button>
            <button
              onClick={() => setSearchType('treks')}
              className={`flex-1 py-3 text-sm font-bold transition-colors ${
                searchType === 'treks'
                  ? 'bg-[#e6513b] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              🥾 Treks & Expeditions
            </button>
          </div>

          {/* Search Row */}
          <div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
            {/* State Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">State</label>
              <select
                value={state}
                onChange={e => setState(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#e6513b] bg-white"
              >
                <option>All</option>
                <option>Himachal Pradesh</option>
                <option>Uttarakhand</option>
              </select>
            </div>

            {/* Destination */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Destination</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                <input
                  list="dest-list"
                  placeholder="Where to go?"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  className="pl-8 pr-3 py-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-[#e6513b]"
                />
                <datalist id="dest-list">
                  {DESTINATIONS_LIST.map(d => (
                    <option key={d.id} value={d.name}>{d.name} — {d.state}</option>
                  ))}
                </datalist>
              </div>
            </div>

            {/* Date */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Travel Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="pl-8 pr-3 py-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-[#e6513b]"
                />
              </div>
            </div>

            {/* Guests + Search */}
            <div className="flex gap-2">
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Travelers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={guests}
                    onChange={e => setGuests(e.target.value)}
                    className="pl-8 pr-2 py-2.5 w-full border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-[#e6513b] bg-white"
                  >
                    <option value="1">1 (Solo)</option>
                    <option value="2">2 (Couple)</option>
                    <option value="4">4 (Family)</option>
                    <option value="6">6 (Group)</option>
                    <option value="10">10+</option>
                  </select>
                </div>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => {
                    const params = new URLSearchParams();
                    if (state && state !== 'All') params.set('state', state);
                    if (destination) params.set('q', destination);
                    if (date) params.set('date', date);
                    if (guests) params.set('guests', guests);
                    onSearch && onSearch({ type: searchType, state, destination, date, guests });
                    navigate(`/hotels?${params.toString()}`);
                  }}
                  className="w-12 h-11 bg-[#e6513b] hover:bg-[#c9402c] text-white rounded-xl flex items-center justify-center transition-colors shadow"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== WHAT'S NEW TICKER ===== */}
      <div className="max-w-5xl mx-auto px-4 mt-5 mb-2">
        <div className="flex items-center gap-3 bg-[#f9b234]/10 border border-[#f9b234]/30 rounded-xl px-4 py-2.5">
          <span className="shrink-0 text-xs font-black uppercase text-[#e6513b] bg-[#e6513b]/10 px-2 py-0.5 rounded">
            What's New
          </span>
          <p className="text-xs font-medium text-slate-700 transition-all truncate">
            {WHATS_NEW_TICKER[ticker]}
          </p>
        </div>
      </div>
    </div>
  );
}
