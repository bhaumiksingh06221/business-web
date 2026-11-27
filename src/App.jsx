import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingSidebars from './components/FloatingSidebars';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Themes from './pages/Themes';
import Destinations from './pages/Destinations';
import Hotels from './pages/Hotels';
import TourOperators from './pages/TourOperators';
import Transport from './pages/Transport';
import Festivals from './pages/Festivals';
import Blogs from './pages/Blogs';
import Register from './pages/Register';
import Login from './pages/Login';

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <Router>
      {/* Sticky Navbar */}
      <Navbar onOpenLogin={() => setLoginOpen(true)} />

      {/* Floating side navigation strips */}
      <FloatingSidebars />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/themes" element={<Themes />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/tour-operators" element={<TourOperators />} />
        <Route path="/transport" element={<Transport />} />
        <Route path="/festivals" element={<Festivals />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl font-black text-slate-200">404</div>
              <p className="text-slate-500 text-sm mt-3">Page not found</p>
              <a href="/" className="mt-6 inline-block text-sm font-bold text-[#e6513b] hover:underline">← Back to Home</a>
            </div>
          </div>
        } />
      </Routes>

      {/* Global Footer */}
      <Footer />

      {/* Login / Register Modal (global) */}
      {loginOpen && <Login onClose={() => setLoginOpen(false)} />}
    </Router>
  );
}
