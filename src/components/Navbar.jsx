import React, { useState } from 'react';
import { Menu, X, PhoneCall, Compass, ShieldCheck, Heart, User, ChevronDown } from 'lucide-react';

export default function Navbar({ onNavigate, activeTab, onOpenBookModal, wishlistCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <div 
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-800 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
              <Compass className="w-6 h-6 text-sky-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-slate-900">Pinnacle</span>
                <span className="text-2xl font-light text-sky-600">Himalayas</span>
              </div>
              <p className="text-[10px] tracking-wider uppercase font-semibold text-slate-400">Himachal & Uttarakhand Trails</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors ${activeTab === 'home' ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'}`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate('packages')}
              className={`text-sm font-medium transition-colors ${activeTab === 'packages' ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'}`}
            >
              Tour Packages
            </button>
            <button 
              onClick={() => onNavigate('destinations')}
              className={`text-sm font-medium transition-colors ${activeTab === 'destinations' ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'}`}
            >
              Destinations
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className={`text-sm font-medium transition-colors ${activeTab === 'about' ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'}`}
            >
              Why Us
            </button>
            <button 
              onClick={() => onNavigate('contact')}
              className={`text-sm font-medium transition-colors ${activeTab === 'contact' ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'}`}
            >
              Contact
            </button>
          </nav>

          {/* Actions & Book Now Button */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-100/80 px-3 py-1.5 rounded-full border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              24x7 Local Support
            </div>

            <a 
              href="tel:+919876543210" 
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-sky-600 transition-colors px-2 py-1"
            >
              <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
              <span>+91 98765 43210</span>
            </a>

            <button 
              onClick={() => onOpenBookModal()}
              className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-200 active:scale-95"
            >
              Plan Your Trip
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center gap-2 md:hidden">
            <button 
              onClick={() => onOpenBookModal()}
              className="bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-full"
            >
              Book Now
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-1 gap-2 pt-1">
            <button
              onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Home</span>
              <span className="text-xs text-slate-400">Featured</span>
            </button>
            <button
              onClick={() => { onNavigate('packages'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Tour Packages</span>
              <span className="text-xs bg-sky-100 text-sky-700 font-semibold px-2 py-0.5 rounded-full">Himachal & UK</span>
            </button>
            <button
              onClick={() => { onNavigate('destinations'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-slate-100"
            >
              Popular Destinations
            </button>
            <button
              onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-slate-100"
            >
              Why Choose Local Operators
            </button>
            <button
              onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2.5 rounded-lg text-slate-800 font-medium hover:bg-slate-100"
            >
              Contact & Emergency Support
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-slate-500 py-1">
              <span>Customer Helpdesk</span>
              <span className="font-semibold text-slate-900">+91 98765 43210</span>
            </div>
            <button
              onClick={() => { onOpenBookModal(); setMobileMenuOpen(false); }}
              className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium text-center shadow"
            >
              Request Custom Mountain Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
