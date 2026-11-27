import React from 'react';
import { Building2, Trees, Home, Image, Video, CalendarDays, Bus, FileText, Share2 } from 'lucide-react';

export default function FloatingSidebars() {
  const leftLinks = [
    { icon: Building2, label: 'Hotels & Resorts', href: '#hotels-section' },
    { icon: Trees, label: 'Eco Properties', href: '#eco-section' },
    { icon: Home, label: 'Homestays', href: '#homestays-section' },
    { icon: Image, label: 'Photo Gallery', href: '#photo-gallery' },
    { icon: Bus, label: 'Tour & Travels', href: '#tour-operators' },
    { icon: Video, label: 'Video Gallery', href: '#video-gallery' },
    { icon: CalendarDays, label: 'Festivals', href: '#festivals-section' },
    { icon: FileText, label: 'Blogs', href: '#blogs-section' }
  ];

  return (
    <>
      {/* Left Floating Quick-Jump Strip */}
      <div className="hidden xl:flex fixed left-0 top-1/2 -translate-y-1/2 z-40 flex-col bg-[#e6513b] rounded-r-xl shadow-lg overflow-hidden">
        {leftLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              title={item.label}
              className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15 last:border-none"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </div>

      {/* Right Floating Social Strip */}
      <div className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col bg-[#e6513b] rounded-l-xl shadow-lg overflow-hidden">
        <a href="#instagram" title="Instagram" className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15">
          <Share2 className="w-4 h-4" />
        </a>
        <a href="#twitter" title="X / Twitter" className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15">
          <Share2 className="w-4 h-4" />
        </a>
        <a href="#facebook" title="Facebook" className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15">
          <Share2 className="w-4 h-4" />
        </a>
        <a href="#youtube" title="YouTube" className="p-2.5 text-white hover:bg-black/20 transition-colors">
          <Share2 className="w-4 h-4" />
        </a>
      </div>
    </>
  );
}
