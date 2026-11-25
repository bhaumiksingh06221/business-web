import React from 'react';
import { Compass, Mail, Phone, MapPin, ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ onNavigate, onFilterState }) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-md">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div className="text-xl font-bold text-white tracking-tight">
                Pinnacle <span className="font-light text-sky-400">Himalayas</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Based in Himachal Pradesh, we specialize in tailor-made mountain journeys across Himachal and Uttarakhand. Dedicated mountain drivers, licensed adventure leaders, and authentic boutique stays.
            </p>

            <div className="pt-2 text-xs space-y-2 text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Head Office: The Mall, Old Manali, Himachal Pradesh 175131</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Branch: Tapovan, Laxman Jhula Road, Rishikesh, Uttarakhand 249192</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>24x7 Helpline: +91 98765 43210 / +91 98160 12345</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Email: travel@pinnaclehimalayas.com</span>
              </div>
            </div>
          </div>

          {/* Himachal Pradesh Circuits */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Himachal Tours</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => onFilterState('Himachal Pradesh')} className="hover:text-white transition-colors">Manali & Solang Valley</button></li>
              <li><button onClick={() => onFilterState('Himachal Pradesh')} className="hover:text-white transition-colors">Spiti Valley 4x4 Circuit</button></li>
              <li><button onClick={() => onFilterState('Himachal Pradesh')} className="hover:text-white transition-colors">Kasol, Tosh & Parvati Valley</button></li>
              <li><button onClick={() => onFilterState('Himachal Pradesh')} className="hover:text-white transition-colors">Dharamshala & McLeodGanj</button></li>
              <li><button onClick={() => onFilterState('Himachal Pradesh')} className="hover:text-white transition-colors">Jibhi & Tirthan Valley</button></li>
              <li><button onClick={() => onFilterState('Himachal Pradesh')} className="hover:text-white transition-colors">Shimla, Kufri & Narkanda</button></li>
            </ul>
          </div>

          {/* Uttarakhand Circuits */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Uttarakhand Tours</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => onFilterState('Uttarakhand')} className="hover:text-white transition-colors">Kedarnath & Badrinath Yatra</button></li>
              <li><button onClick={() => onFilterState('Uttarakhand')} className="hover:text-white transition-colors">Rishikesh Yoga & Rafting</button></li>
              <li><button onClick={() => onFilterState('Uttarakhand')} className="hover:text-white transition-colors">Mussoorie & George Everest</button></li>
              <li><button onClick={() => onFilterState('Uttarakhand')} className="hover:text-white transition-colors">Auli Skiing & Chopta Trek</button></li>
              <li><button onClick={() => onFilterState('Uttarakhand')} className="hover:text-white transition-colors">Nainital & Jim Corbett Safari</button></li>
              <li><button onClick={() => onFilterState('Uttarakhand')} className="hover:text-white transition-colors">Tungnath & Chandrashila Peak</button></li>
            </ul>
          </div>

          {/* Trust & Accreditations */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Security & Quality</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Himachal Tourism Dept. Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Uttarakhand Tourism Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>20% Advance • Free Rescheduling</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24x7 Realtime Weather & BRO alerts</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-semibold text-slate-300">Accepted Payment Modes:</span>
              <p className="text-[11px] text-slate-500 mt-1">UPI (GPay/PhonePe), NetBanking, NEFT/RTGS & All Major Cards</p>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Pinnacle Himalayas Travel Co. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Cancellation & Refunds</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
