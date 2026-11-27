import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Menu, X, ChevronDown, ChevronRight, Compass } from 'lucide-react';

export default function Navbar({ onOpenLogin }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState(null);

  const isActive = (path) => location.pathname === path;

  const toggleMobileSubmenu = (label) => {
    setExpandedMobileMenu(prev => prev === label ? null : label);
  };

  const navItems = [
    { label: 'Home', path: '/' },
    {
      label: 'About Us',
      path: '/about',
      dropdown: [
        { label: 'About Us', path: '/about' },
        { label: 'Blogs & Guides', path: '/blogs' },
        { label: 'Contact', path: '/about' }
      ]
    },
    { label: 'Themes', path: '/themes' },
    { label: 'Destinations', path: '/destinations' },
    {
      label: 'Book Now',
      path: '/hotels',
      dropdown: [
        { label: 'Hotels & Resorts', path: '/hotels' },
        { label: 'Homestays', path: '/hotels' },
        { label: 'Tour Operators', path: '/tour-operators' },
        { label: 'Transport & Cabs', path: '/transport' }
      ]
    },
    {
      label: 'Explore',
      path: '/festivals',
      dropdown: [
        { label: 'Festivals & Events', path: '/festivals' },
        { label: 'Travel Blogs', path: '/blogs' },
        { label: 'Photo Gallery', path: '/#photo-gallery' }
      ]
    },
    {
      label: 'Register',
      path: '/register',
      dropdown: [
        { label: 'Hotel Registration', path: '/register' },
        { label: 'Tour & Travel Registration', path: '/register' }
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-xs">
      {/* Top Welcome Bar */}
      <div className="bg-slate-900 text-white text-center py-1.5 px-3 text-[11px] sm:text-xs font-medium tracking-wide truncate">
        Welcome to Pinnacle Himalayas Tourism — Himachal Pradesh &amp; Uttarakhand
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#e6513b] text-white flex items-center justify-center shadow-xs">
              <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <span className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight block leading-none">
                Himachal &amp; UK
              </span>
              <span className="text-[9px] sm:text-[11px] font-semibold text-[#e6513b] tracking-wider uppercase block mt-0.5">
                Tourism Board Portal
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center h-full">
            {navItems.map((item) => (
              <div key={item.label} className="relative group h-full flex items-center">
                <Link
                  to={item.path}
                  className={`px-3 xl:px-5 h-full flex items-center gap-1 text-xs xl:text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-[#e6513b] text-white'
                      : 'text-slate-700 hover:bg-[#e6513b]/10 hover:text-[#e6513b]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown className="w-3.5 h-3.5 opacity-75" />}
                </Link>

                {item.dropdown && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-xl border border-slate-100 rounded-b-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.path}
                        className="block px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#e6513b]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <Link
              to="/hotels"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
              title="Search Hotels & Tours"
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              onClick={onOpenLogin}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
              title="Login / Signup"
            >
              <User className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Full Accordion */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1 shadow-lg max-h-[82vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-slate-50 last:border-none pb-1">
              <div className="flex items-center justify-between">
                <Link
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive(item.path) ? 'bg-[#e6513b] text-white' : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <button
                    onClick={() => toggleMobileSubmenu(item.label)}
                    className="p-2 text-slate-400 hover:text-slate-700"
                    aria-label="Expand submenu"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        expandedMobileMenu === item.label ? 'rotate-180 text-[#e6513b]' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* Sub-links in Mobile */}
              {item.dropdown && expandedMobileMenu === item.label && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50/70 rounded-lg mt-1 mb-2">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-2 px-3 text-xs font-medium text-slate-600 hover:text-[#e6513b] hover:bg-white rounded-md"
                    >
                      <span>{sub.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Quick Mobile CTAs */}
          <div className="pt-3 flex gap-2">
            <Link
              to="/hotels"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 text-center bg-[#e6513b] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              Book Hotel
            </Link>
            <Link
              to="/transport"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 text-center border border-slate-200 text-slate-700 text-xs font-bold rounded-xl"
            >
              Hire Cab
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
