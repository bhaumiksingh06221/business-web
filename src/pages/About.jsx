import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-100 to-sky-200 text-slate-900 p-6">
      <div className="max-w-2xl text-center space-y-4">
        <div className="inline-flex items-center gap-2 justify-center bg-white/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
          <Compass className="w-5 h-5 text-sky-600" />
          <span className="font-semibold text-sky-800">About Pinnacle Himalayas</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Your Trusted Himalayan Travel Partner
        </h1>
        <p className="text-lg text-slate-800">
          We are a locally‑operated tour company based in Himachal Pradesh, offering curated journeys across Himachal & Uttarakhand. Our focus is on safety, authentic experiences, and personalized service.
        </p>
        <p className="text-sm text-slate-700">
          Established in 2020, our team of mountain guides, drivers, and hospitality experts ensures every traveler gets a seamless, memorable adventure.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 rounded-full shadow-lg transition-all"
        >
          <span>Back to Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
