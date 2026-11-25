import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import PackageCard from './components/PackageCard';
import TourModal from './components/TourModal';
import BookingModal from './components/BookingModal';
import FeaturedSections from './components/FeaturedSections';
import Footer from './components/Footer';
import { TOURS_DATA } from './data/travelData';
import { SlidersHorizontal, Check } from 'lucide-react';
import Landing from './pages/Landing';
import Login from './pages/Login';
import About from './pages/About';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedStateFilter, setSelectedStateFilter] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceSort, setPriceSort] = useState('recommended');
  const [activeTourModal, setActiveTourModal] = useState(null);
  const [activeBookingModal, setActiveBookingModal] = useState(null);

  const filteredTours = useMemo(() => {
    return TOURS_DATA.filter(tour => {
      if (selectedStateFilter !== 'all' && tour.state !== selectedStateFilter) return false;
      if (selectedCategory !== 'all' && !tour.category.toLowerCase().includes(selectedCategory.toLowerCase())) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matches =
          tour.title.toLowerCase().includes(q) ||
          tour.location.toLowerCase().includes(q) ||
          tour.state.toLowerCase().includes(q) ||
          tour.highlights.some(h => h.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (priceSort === 'low-to-high') return a.price - b.price;
      if (priceSort === 'high-to-low') return b.price - a.price;
      if (priceSort === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedStateFilter, selectedCategory, searchQuery, priceSort]);

  const handleHeroSearch = criteria => {
    if (criteria.state && criteria.state !== 'all') setSelectedStateFilter(criteria.state);
    if (criteria.destination && criteria.destination !== 'All Destinations') setSearchQuery(criteria.destination);
    else setSearchQuery('');
    const el = document.getElementById('featured-packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDestinationSelect = state => {
    setSelectedStateFilter(state);
    const el = document.getElementById('featured-packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/home"
          element={
            <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-sky-500 selection:text-white">
              <Navbar onNavigate={setActiveTab} activeTab={activeTab} onOpenBookModal={() => setActiveBookingModal({})} />
              <HeroSearch onSearch={handleHeroSearch} activeFilter={selectedStateFilter} setActiveFilter={setSelectedStateFilter} />
              <main id="featured-packages" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1">
                {/* Header & filters omitted for brevity – use same markup as before */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
                    <span className="text-xs font-semibold text-slate-400 shrink-0">Vibe:</span>
                    {['all', 'Adventure', 'Spiritual', 'Wildlife', 'Snow'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors shrink-0 ${
                          selectedCategory === cat ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat === 'all' ? 'All Types' : cat}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500 font-medium">Sort By:</span>
                    <select
                      value={priceSort}
                      onChange={e => setPriceSort(e.target.value)}
                      className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-slate-800 cursor-pointer"
                    >
                      <option value="recommended">Curator's Choice</option>
                      <option value="low-to-high">Price: Low to High</option>
                      <option value="high-to-low">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                  </div>
                </div>
                {filteredTours.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTours.map(tour => (
                      <PackageCard
                        key={tour.id}
                        tour={tour}
                        onSelect={setActiveTourModal}
                        onBookNow={setActiveBookingModal}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto">
                    <h3 className="text-lg font-bold text-slate-800">No matching tours found</h3>
                    <button
                      onClick={() => {
                        setSelectedStateFilter('all');
                        setSelectedCategory('all');
                        setSearchQuery('');
                      }}
                      className="mt-4 px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </main>
              <FeaturedSections onSelectDestination={handleDestinationSelect} onOpenBookModal={() => setActiveBookingModal({})} />
              <Footer onNavigate={setActiveTab} onFilterState={handleDestinationSelect} />
              {activeTourModal && (
                <TourModal tour={activeTourModal} onClose={() => setActiveTourModal(null)} onBookNow={tour => {
                  setActiveTourModal(null);
                  setActiveBookingModal(tour);
                }} />
              )}
              {activeBookingModal && (
                <BookingModal tour={activeBookingModal.title ? activeBookingModal : null} onClose={() => setActiveBookingModal(null)} />
              )}
            </div>
          }
        />
        <Route path="*" element={<div className='p-8 text-center'>Page not found</div>} />
      </Routes>
    </Router>
  );
}
