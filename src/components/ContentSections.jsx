import React from 'react';
import { Link } from 'react-router-dom';
import { THEMES_DATA, DESTINATIONS_LIST, PHOTO_GALLERY, VIDEO_GALLERY, TOUR_OPERATORS } from '../data/travelData';
import { MapPin, Phone, Mail, Play, ChevronRight } from 'lucide-react';

export function ThemesSection() {
  return (
    <section className="bg-slate-50 py-16" id="themes-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Explore by Interest</span>
          <h2 className="mt-1 text-3xl font-black text-slate-900">Tour Themes</h2>
          <p className="text-sm text-slate-500 mt-1">Find the perfect style of travel across the Himalayas</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {THEMES_DATA.map(theme => (
            <div key={theme.id} className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer">
              <img src={theme.image} alt={theme.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                <h4 className="font-black text-sm">{theme.title}</h4>
                <p className="text-[11px] text-white/75 mt-0.5 leading-snug">{theme.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DestinationsSection() {
  return (
    <section className="py-16" id="destinations-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Where to Go</span>
            <h2 className="mt-1 text-3xl font-black text-slate-900">Popular Destinations</h2>
          </div>
          <Link to="/destinations" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#e6513b] hover:underline">
            All Destinations <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {DESTINATIONS_LIST.slice(0, 10).map(dest => (
            <div key={dest.id} className="group relative rounded-xl overflow-hidden aspect-[4/5] cursor-pointer">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                <div className="flex items-center gap-1 text-[11px] text-white/75">
                  <MapPin className="w-3 h-3" />
                  <span>{dest.state}</span>
                </div>
                <h4 className="font-black text-sm mt-0.5">{dest.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PhotoGallerySection() {
  return (
    <section className="bg-slate-50 py-16" id="photo-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Visual Journey</span>
          <h2 className="mt-1 text-3xl font-black text-slate-900">Photo Gallery</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {PHOTO_GALLERY.map((p, i) => (
            <div key={i} className={`group relative rounded-2xl overflow-hidden ${i === 0 || i === 5 ? 'aspect-video' : 'aspect-square'} cursor-pointer`}>
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-semibold text-sm bg-black/50 px-3 py-1.5 rounded-full">{p.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoGallerySection() {
  return (
    <section className="py-16" id="video-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Watch & Explore</span>
          <h2 className="mt-1 text-3xl font-black text-slate-900">Video Gallery</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VIDEO_GALLERY.map((v, i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden aspect-video cursor-pointer">
              <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-[#e6513b] transition-colors flex items-center justify-center shadow-lg">
                  <Play className="w-6 h-6 text-[#e6513b] group-hover:text-white ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-semibold text-sm drop-shadow">{v.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TourOperatorsSection() {
  return (
    <section className="bg-slate-50 py-16" id="tour-operators">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Government Registered</span>
          <h2 className="mt-1 text-3xl font-black text-slate-900">Tour & Travel Operators</h2>
          <p className="text-sm text-slate-500 mt-1">Verified local partners across Himachal Pradesh & Uttarakhand</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOUR_OPERATORS.map(op => (
            <div key={op.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3">
              <div>
                <h4 className="font-black text-sm text-slate-900">{op.name}</h4>
                <div className="flex items-start gap-1.5 mt-2 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#e6513b] shrink-0 mt-0.5" />
                  <span>{op.address}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                  <span>{op.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                  <span>{op.email}</span>
                </div>
              </div>
              <a
                href={`https://wa.me/91${op.phone}?text=Hello%20I%20want%20to%20enquire%20about%20your%20Himachal%20Uttarakhand%20tours`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl text-center transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
