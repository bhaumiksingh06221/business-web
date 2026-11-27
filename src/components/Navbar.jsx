import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Menu, X, ChevronDown, Compass } from 'lucide-react';

export default function Navbar({ onOpenLogin }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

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
        { label: 'Photo Gallery', path: '/#gallery' }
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
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Welcome Bar */}
      <div className="bg-slate-900 text-white text-center py-1.5 text-xs font-medium tracking-wide">
        Welcome to Pinnacle Himalayas Tourism — Himachal Pradesh & Uttarakhand
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-xl bg-[#e6513b] text-white flex items-center justify-center shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight block leading-none">
                Himachal & UK
              </span>
              <span className="text-[11px] font-semibold text-[#e6513b] tracking-wider uppercase">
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
                  className={`px-5 h-full flex items-center gap-1 text-sm font-medium transition-colors ${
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
          <div className="flex items-center gap-3">
            <Link
              to="/hotels"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
              title="Search Hotels & Tours"
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              onClick={onOpenLogin}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
              title="Login / Signup"
            >
              <User className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1 shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold ${
                isActive(item.path) ? 'bg-[#e6513b] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
