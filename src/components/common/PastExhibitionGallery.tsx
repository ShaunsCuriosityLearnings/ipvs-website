import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight, Ticket, Camera, ZoomIn } from 'lucide-react';
import { getMediaUrl } from '../../utils/media';

interface PastExhibitionGalleryProps {
  onOpenModal?: (mode: 'exhibitor' | 'visitor' | 'contact') => void;
  className?: string;
}

// 34 curated 2026 exhibition images (stalls, visitor crowds, live demos, B2B meetings & inauguration)
const PAST_GALLERY_IMAGES = [
  // Exhibition Floor & Brand Stalls
  { id: 1, src: '/we/ipvs-2026-curated/grundfos-pavilion-crowd.webp', title: 'Grundfos Pavilion & Visitor Crowd', category: 'Exhibition Floor', brand: 'GRUNDFOS' },
  { id: 2, src: '/we/ipvs-2026-curated/alfa-pumps-stall-crowd.webp', title: 'Alfa Pumps Industrial Stall & Visitors', category: 'Exhibition Floor', brand: 'ALFA PUMPS' },
  { id: 3, src: '/we/ipvs-2026-curated/profa-pumps-stall.webp', title: 'Profa Pumps Busy Exhibition Booth', category: 'Exhibition Floor' },
  { id: 4, src: '/we/ipvs-2026-curated/rv5e-wilo-aisle-crowd.webp', title: 'Packed Exhibition Aisle at RV5E & Wilo', category: 'Exhibition Floor', brand: 'WILO / RV5E' },
  { id: 5, src: '/we/ipvs-2026-curated/tvs-green-pumps-stall.webp', title: 'TVS Green Water Pumps Visitor Engagement', category: 'Exhibition Floor', brand: 'LUCAS TVS' },
  { id: 6, src: '/we/ipvs-2026-curated/fivebro-alpha-showcase.webp', title: 'Fivebro Illuminated Fluid Systems Pavilion', category: 'Exhibition Floor', brand: 'FIVEBRO' },
  { id: 7, src: '/we/ipvs-2026-curated/day2-floor-crowd.webp', title: 'Bustling Exhibition Floor & Buyer Crowd', category: 'Exhibition Floor' },
  { id: 8, src: '/we/ipvs-2026-curated/aqua-group-stall.webp', title: 'Aqua Group Stall & Trade Visitors', category: 'Exhibition Floor' },
  { id: 9, src: '/we/ipvs-2026-curated/day2-packed-aisle.webp', title: 'High Visitor Footfall Across Main Hall', category: 'Exhibition Floor' },
  { id: 10, src: '/we/ipvs-2026-curated/aquasub-pavilion.webp', title: 'Aquasub Engineering Pavilion & Crowd', category: 'Exhibition Floor' },
  { id: 11, src: '/we/ipvs-2026-curated/ksb-stall-crowd.webp', title: 'KSB Pumps Pavilion & Buyer Inquiries', category: 'Exhibition Floor' },

  // Live Demos & Machinery
  { id: 12, src: '/we/ipvs-2026-curated/omval-valves-demo.webp', title: 'Omval Controls Valve & Actuator Showcase', category: 'Live Demos' },
  { id: 13, src: '/we/ipvs-2026-curated/valve-actuator-buyers.webp', title: 'Engineers Inspecting Valve & Actuator Hardware', category: 'Live Demos' },
  { id: 14, src: '/we/ipvs-2026-curated/process-pumps-demo.webp', title: 'Heavy Industrial Process Pumps Live Demo', category: 'Live Demos' },
  { id: 15, src: '/we/ipvs-2026-curated/equipment-inspection.webp', title: 'Technical Delegation Inspecting Machinery', category: 'Live Demos' },
  { id: 16, src: '/we/ipvs-2026-curated/industrial-valves-lineup.webp', title: 'Precision Industrial Valves Display Lineup', category: 'Live Demos' },
  { id: 17, src: '/we/ipvs-2026-curated/nilon-valves-display.webp', title: 'Nilon Valves Automated & Cryogenic Display', category: 'Live Demos', brand: 'NILON VALVES' },
  { id: 18, src: '/we/ipvs-2026-curated/valve-hardware-crowd.webp', title: 'Trade Buyers Examining Control Valves', category: 'Live Demos' },
  { id: 19, src: '/we/ipvs-2026-curated/live-valve-briefing.webp', title: 'Live Technical Valve Briefing on Floor', category: 'Live Demos' },

  // B2B Meetings & Networking
  { id: 20, src: '/we/ipvs-2026-curated/visitor-registration-crowd.webp', title: 'Packed Trade Visitor Registration Arena', category: 'B2B Meetings' },
  { id: 21, src: '/we/ipvs-2026-curated/falcon-pumps-networking.webp', title: 'Executive Networking at Falcon Pumps', category: 'B2B Meetings', brand: 'FALCON PUMPS' },
  { id: 22, src: '/we/ipvs-2026-curated/b2b-partnership-handshake.webp', title: 'B2B Partnership & Dealmaking Handshake', category: 'B2B Meetings' },
  { id: 23, src: '/we/ipvs-2026-curated/lt-valves-discussions.webp', title: 'L&T Valves Technical Buyer Discussions', category: 'B2B Meetings', brand: 'L&T VALVES' },
  { id: 24, src: '/we/ipvs-2026-curated/b2b-sitdown-meetings.webp', title: 'One-on-One Procurement Meetings at Booth', category: 'B2B Meetings' },
  { id: 25, src: '/we/ipvs-2026-curated/buyer-seller-networking.webp', title: 'High-Value Buyer-Seller Consultations', category: 'B2B Meetings' },

  // Inauguration & Appreciation
  { id: 26, src: '/we/ipvs-2026-curated/ipvs-grand-entrance.webp', title: 'IPVS Grand Exhibition Entrance Gate', category: 'Inauguration' },
  { id: 27, src: '/we/ipvs-2026-curated/grand-ribbon-cutting.webp', title: 'Official Day 1 Ribbon-Cutting Ceremony', category: 'Inauguration' },
  { id: 28, src: '/we/ipvs-2026-curated/ceremonial-lamp-lighting.webp', title: 'Ceremonial Lamp Lighting by Industry Leaders', category: 'Inauguration' },
  { id: 29, src: '/we/ipvs-2026-curated/inauguration-leadership-team.webp', title: 'Inauguration Leadership Team on Floor', category: 'Inauguration' },
  { id: 30, src: '/we/ipvs-2026-curated/grundfos-appreciation.webp', title: 'Grundfos Exhibitor Recognition & Memento', category: 'Inauguration', brand: 'GRUNDFOS' },
  { id: 31, src: '/we/ipvs-2026-curated/lt-valves-appreciation.webp', title: 'L&T Valves Exhibitor Recognition', category: 'Inauguration', brand: 'L&T VALVES' },
  { id: 32, src: '/we/ipvs-2026-curated/fivebro-appreciation.webp', title: 'Fivebro Water Services Exhibitor Recognition', category: 'Inauguration', brand: 'FIVEBRO' },
  { id: 33, src: '/we/ipvs-2026-curated/arrow-technocast-appreciation.webp', title: 'Arrow Technocast Exhibitor Recognition', category: 'Inauguration', brand: 'ARROW TECHNOCAST' },
  { id: 34, src: '/we/ipvs-2026-curated/bell-o-seal-appreciation.webp', title: 'Bell-O-Seal Valves Exhibitor Recognition', category: 'Inauguration', brand: 'BELL-O-SEAL' }
].map(img => ({
  ...img,
  src: getMediaUrl(img.src)
}));

export const PastExhibitionGallery: React.FC<PastExhibitionGalleryProps> = ({
  onOpenModal,
  className = ""
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Exhibition Floor', 'Inauguration', 'B2B Meetings', 'Live Demos'];

  const filteredImages = selectedCategory === 'All' 
    ? PAST_GALLERY_IMAGES 
    : PAST_GALLERY_IMAGES.filter(img => img.category === selectedCategory);

  const handlePrevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + PAST_GALLERY_IMAGES.length) % PAST_GALLERY_IMAGES.length);
    }
  };

  const handleNextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % PAST_GALLERY_IMAGES.length);
    }
  };

  return (
    <section className={`py-8 sm:py-10 bg-[#F4F7FE] text-slate-900 ${className}`}>
      
      {/* Outer Editorial Container */}
      <div className="max-w-[98%] 2xl:max-w-[1600px] mx-auto">
        
        <div className="bg-white rounded-3xl sm:rounded-[32px] p-5 sm:p-7 lg:p-8 border border-slate-100 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.06)] relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            
            {/* ========================================================
                LEFT COLUMN: EDITORIAL TYPOGRAPHY & OVERVIEW
                ======================================================== */}
            <div className="lg:col-span-4 space-y-4 lg:pr-4 flex flex-col justify-between h-full text-left">
              
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#111183]/10 text-[#111183] text-xs font-bold uppercase tracking-wider">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Exhibition Showcase</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-heading leading-tight">
                  Exhibition <br />
                  <span className="text-[#0e89d0] font-bold">Glimpses</span>
                </h2>

                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans pt-1">
                  <p>
                    Experience genuine photographs from IPVS editions featuring global leaders including <strong>ANDRITZ, Grundfos, Wilo, Sant Valves</strong>, and 100+ industrial exhibitors alongside 7,000+ trade buyers.
                  </p>
                  <p>
                    From high-volume pump test rigs and smart control valves to high-level B2B networking and dignitaries' addresses at IPVS 2026.
                  </p>
                </div>
              </div>

              {/* View Full Gallery CTA Button */}
              <div className="pt-2 lg:pt-4 space-y-2">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#111183] to-[#0e89d0] hover:from-[#0d0d6c] hover:to-[#0c74b1] text-white font-extrabold text-xs transition-all shadow-lg hover:shadow-blue-900/30 flex items-center justify-between sm:justify-start space-x-4 group uppercase tracking-wider"
                >
                  <span>Explore Full Gallery ({PAST_GALLERY_IMAGES.length}+ Photos)</span>
                  <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:text-white group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[11px] text-slate-400 font-medium">
                  Click on any photo to inspect high-resolution full screen.
                </p>
              </div>

            </div>

            {/* ========================================================
                RIGHT COLUMN: ASYMMETRIC BENTO GRID (FEATURING FINALLE IMAGES)
                ======================================================== */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              
              {/* --- COLUMN 1: Featuring ANDRITZ & GRUNDFOS (finalle 5 & 1) --- */}
              <div className="flex flex-col gap-3.5 sm:gap-4">
                
                {/* 1. ANDRITZ Illuminated Grand Stall (finalle 5) */}
                <div 
                  onClick={() => setLightboxIndex(0)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-[16/11] cursor-pointer shadow-sm border-0 hover:shadow-md"
                >
                  <img 
                    src={PAST_GALLERY_IMAGES[0].src} 
                    alt={PAST_GALLERY_IMAGES[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
                    <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider">ANDRITZ</span>
                    <p className="text-xs font-semibold text-white truncate">{PAST_GALLERY_IMAGES[0].title}</p>
                  </div>
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/60 text-white text-[10px] font-bold backdrop-blur-md">
                    Featured
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* 2. Grundfos Industrial Pumps & Game Zone Stall (finalle 1) */}
                <div 
                  onClick={() => setLightboxIndex(1)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-[16/11] cursor-pointer shadow-sm border-0 hover:shadow-md"
                >
                  <img 
                    src={PAST_GALLERY_IMAGES[1].src} 
                    alt={PAST_GALLERY_IMAGES[1].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
                    <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider">GRUNDFOS</span>
                    <p className="text-xs font-semibold text-white truncate">{PAST_GALLERY_IMAGES[1].title}</p>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>

              {/* --- COLUMN 2: Featuring WILO & SANT VALVES (finalle 3, 4, 2) --- */}
              <div className="flex flex-col gap-3.5 sm:gap-4">
                
                {/* 3. Wilo Multistage Pumps & High Traffic Stalls (finalle 3) */}
                <div 
                  onClick={() => setLightboxIndex(2)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-[16/11] cursor-pointer shadow-sm border-0 hover:shadow-md"
                >
                  <img 
                    src={PAST_GALLERY_IMAGES[2].src} 
                    alt={PAST_GALLERY_IMAGES[2].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
                    <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">WILO</span>
                    <p className="text-xs font-semibold text-white truncate">{PAST_GALLERY_IMAGES[2].title}</p>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* 4 & 5: Two Side-by-Side Cards (Sant Valves demo & Wilo VIP desk) */}
                <div className="grid grid-cols-2 gap-3.5">
                  {/* Sant Valves & Heavy Machinery (finalle 4) */}
                  <div 
                    onClick={() => setLightboxIndex(3)}
                    className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-square cursor-pointer shadow-sm border-0 hover:shadow-md"
                  >
                    <img 
                      src={PAST_GALLERY_IMAGES[3].src} 
                      alt={PAST_GALLERY_IMAGES[3].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2 text-left">
                      <p className="text-[10px] font-bold text-white truncate">Sant Valves</p>
                    </div>
                  </div>

                  {/* Wilo VIP Customer Desk (finalle 2) */}
                  <div 
                    onClick={() => setLightboxIndex(4)}
                    className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-square cursor-pointer shadow-sm border-0 hover:shadow-md"
                  >
                    <img 
                      src={PAST_GALLERY_IMAGES[4].src} 
                      alt={PAST_GALLERY_IMAGES[4].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2 text-left">
                      <p className="text-[10px] font-bold text-white truncate">Wilo B2B Desk</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* --- COLUMN 3: Inauguration, Conference & Expo Highlights (webkeep 0, 7, 1, 3) --- */}
              <div className="flex flex-col gap-3.5 sm:gap-4">
                
                {/* 6. Grand Inauguration (webkeep.webp) */}
                <div 
                  onClick={() => setLightboxIndex(5)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-[16/11] cursor-pointer shadow-sm border-0 hover:shadow-md"
                >
                  <img 
                    src={PAST_GALLERY_IMAGES[5].src} 
                    alt={PAST_GALLERY_IMAGES[5].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
                    <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">Inauguration</span>
                    <p className="text-xs font-semibold text-white truncate">{PAST_GALLERY_IMAGES[5].title}</p>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* 7 & 8: Two Side-by-Side Cards (Pumps Showcase & B2B Meetings) */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div 
                    onClick={() => setLightboxIndex(6)}
                    className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-square cursor-pointer shadow-sm border-0 hover:shadow-md"
                  >
                    <img 
                      src={PAST_GALLERY_IMAGES[6].src} 
                      alt={PAST_GALLERY_IMAGES[6].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2 text-left">
                      <p className="text-[10px] font-bold text-white truncate">Exhibition Floor</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => setLightboxIndex(7)}
                    className="group relative rounded-2xl overflow-hidden bg-slate-100 aspect-square cursor-pointer shadow-sm border-0 hover:shadow-md"
                  >
                    <img 
                      src={PAST_GALLERY_IMAGES[7].src} 
                      alt={PAST_GALLERY_IMAGES[7].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2 text-left">
                      <p className="text-[10px] font-bold text-white truncate">B2B Deals</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ========================================================
          FULL EXHIBITION GALLERY MODAL (80+ PHOTOS GRID VIEW)
          ======================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-7xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-left relative border border-slate-200">
            
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between gap-4 bg-slate-50">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0e89d0]">
                  IPVS Event Photographs
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                  Exhibition Photo Gallery
                </h3>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    onOpenModal && onOpenModal('visitor');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#111183] to-[#0e89d0] hover:from-[#0d0d6c] hover:to-[#0c74b1] transition-all flex items-center shadow-md"
                >
                  <Ticket className="w-3.5 h-3.5 mr-1.5" />
                  Visitor Registration
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="px-6 py-3 border-b border-slate-100 bg-white flex items-center space-x-2 overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-slate-400 mr-2 uppercase shrink-0">Filter:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat 
                      ? 'bg-[#111183] text-white shadow-sm' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat} {cat === 'All' ? `(${PAST_GALLERY_IMAGES.length})` : ''}
                </button>
              ))}
            </div>

            {/* Modal Body: Scrollable Grid of All Images */}
            <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredImages.map((img) => {
                const originalIndex = PAST_GALLERY_IMAGES.findIndex(item => item.id === img.id);
                return (
                  <div
                    key={img.id}
                    onClick={() => setLightboxIndex(originalIndex)}
                    className="group relative rounded-2xl overflow-hidden bg-slate-100 cursor-pointer shadow-sm aspect-[4/3] border border-slate-200/80"
                  >
                    <img 
                      src={img.src} 
                      alt={img.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5 text-left">
                      <p className="text-[11px] font-bold text-white leading-tight line-clamp-2">{img.title}</p>
                      <span className="text-[10px] text-cyan-300 font-medium">{img.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer Strip */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
              <span>High-resolution photographs from the IPVS 2026 exhibition.</span>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================
          FULLSCREEN LIGHTBOX VIEWER FOR INDIVIDUAL PHOTOS
          ======================================================== */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 animate-in fade-in duration-200">
          
          {/* Lightbox Top Control Bar */}
          <div className="flex items-center justify-between text-white border-b border-white/10 pb-4 max-w-7xl mx-auto w-full">
            <div className="space-y-0.5 text-left">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Photo {lightboxIndex + 1} of {PAST_GALLERY_IMAGES.length}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                {PAST_GALLERY_IMAGES[lightboxIndex].title}
              </h4>
            </div>

            <button
              onClick={() => setLightboxIndex(null)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Center Image View */}
          <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full">
            <button
              onClick={handlePrevPhoto}
              className="absolute left-2 sm:left-4 z-30 p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 transition-all shadow-xl"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] max-w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
              <img 
                src={PAST_GALLERY_IMAGES[lightboxIndex].src} 
                alt={PAST_GALLERY_IMAGES[lightboxIndex].title}
                className="max-h-[75vh] w-auto max-w-full object-contain mx-auto" 
              />
            </div>

            <button
              onClick={handleNextPhoto}
              className="absolute right-2 sm:right-4 z-30 p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 transition-all shadow-xl"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Bottom Control Bar */}
          <div className="max-w-7xl mx-auto w-full border-t border-white/10 pt-3 flex items-center justify-between text-xs text-slate-400">
            <span>{PAST_GALLERY_IMAGES[lightboxIndex].category}</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrevPhoto}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium"
              >
                Previous
              </button>
              <button
                onClick={handleNextPhoto}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      )}

    </section>
  );
};
