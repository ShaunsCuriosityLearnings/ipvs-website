import React from 'react';
import {
  Play,
  ArrowRight,
  Award,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { getMediaUrl } from '../../utils/media';

interface HeroProps {
  onOpenModal: (mode: 'exhibitor' | 'visitor' | 'contact') => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  const heroVideos = [
    {
      id: 'oW1sFkkwmSU',
      title: 'IPVS Exhibition Highlights — Official Showcase',
      embedUrl: 'https://www.youtube.com/embed/oW1sFkkwmSU?rel=0',
    },
    {
      id: 'Ms4D5MgfzeQ',
      title: 'IPVS Floor Action & Exhibitor Experience',
      embedUrl: 'https://www.youtube.com/embed/Ms4D5MgfzeQ?rel=0',
    },
  ];

  return (
    <section id="hero" className="relative bg-gradient-to-br from-[#111183] via-[#0f4f9e] to-[#0e89d0] text-white pt-36 sm:pt-40 lg:pt-44 pb-32 sm:pb-36 lg:pb-40 overflow-hidden">

      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#00D2FF]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-[98%] 2xl:max-w-[1600px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column - Main Headline & Information */}
          <div className="lg:col-span-7 space-y-6 text-left">

            {/* Subhead Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#38BDF8] text-xs font-bold tracking-wider uppercase backdrop-blur-md">
              <Award className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>IPVS 2027</span>
              <span className="text-white/40">|</span>
              <span className="text-white">Between Nov / Dec 2027</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-heading">
              Discover Technologies Driving India's <span className="text-[#38BDF8]">Fastest Growing Industries</span>
            </h1>

            {/* Sub-headline description */}
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl font-normal leading-relaxed">
              From Ethanol Plants and Water Treatment to pharmaceuticals, chemicals, food processing, and Industry 4.0, discover the latest Pumps, Valves & Automation and process technologies under one roof.
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                <span>100+ Exhibitors</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                <span>+10000 Visitors</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                <span>HITEX Exhibition Center, Hyderabad</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                <span>Ethanol, Pharma & Water Sectors</span>
              </div>
            </div>

            {/* Key Focus Sectors Strip */}
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md text-xs text-slate-200 space-y-1">
              <span className="text-[#38BDF8] font-bold block uppercase tracking-wider text-[11px]">
                We are mainly focused towards:
              </span>
              <p className="text-slate-100 font-medium leading-relaxed">
                Pumps, Valves | Oil & Gas | Pharma | Water | Chemicals | Power | Steel | Food | Cement | EPC | OEM
              </p>
            </div>

            {/* CTA Buttons - Single row on mobile */}
            <div className="flex flex-row items-center gap-2 sm:gap-4 pt-4 w-full">
              <button
                onClick={() => onOpenModal('exhibitor')}
                className="flex-1 sm:flex-initial px-3 sm:px-8 py-3.5 sm:py-4 rounded-xl text-[11px] sm:text-sm font-bold text-white bg-gradient-to-r from-[#111183] to-[#0e89d0] hover:from-[#0d0d6c] hover:to-[#0c74b1] shadow-xl shadow-blue-950/50 border border-white/20 transition-all uppercase tracking-wider flex items-center justify-center text-center whitespace-nowrap"
              >
                <span>Become Exhibitor</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5" />
              </button>

              <button
                onClick={() => onOpenModal('visitor')}
                className="flex-1 sm:flex-initial px-3 sm:px-8 py-3.5 sm:py-4 rounded-xl text-[11px] sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all uppercase tracking-wider flex items-center justify-center text-center whitespace-nowrap backdrop-blur-md"
              >
                <span>Register As Visitor</span>
              </button>
            </div>

          </div>

          {/* Right Column - IPVS Official Main Logo + 2 Official Event Videos */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end">

            {/* IPVS Main Logo Card */}
            <div className="flex justify-center lg:justify-end mb-4 w-full max-w-[440px]">
              <div className="bg-white p-2.5 sm:p-3 rounded-2xl shadow-2xl border-2 border-white/30 hover:scale-[1.02] transition-all duration-300 w-full flex items-center justify-between space-x-3 group">
                <img
                  src={getMediaUrl("/ipvs_logo.jpg")}
                  alt="IPVS 2027 Main Exhibition Official Logo"
                  className="h-12 sm:h-14 w-auto object-contain rounded-lg"
                />
                <div className="text-left pr-2">
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#0e89d0]">Official Exhibition</span>
                  <h4 className="text-sm font-black text-slate-900 font-heading leading-tight">IPVS 2027</h4>
                  <p className="text-[11px] text-slate-500 font-medium">HITEX Hyderabad • Between Nov / Dec 2027</p>
                </div>
              </div>
            </div>

            {/* Dual YouTube Video Showcase */}
            <div className="w-full max-w-[440px] space-y-3.5">
              {heroVideos.map((vid, idx) => (
                <div
                  key={vid.id}
                  className="rounded-2xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.45)] border-2 border-white/25 bg-slate-950"
                >
                  <div className="px-3.5 py-2 bg-slate-900/95 border-b border-white/10 flex items-center justify-between">
                    <span className="inline-flex items-center space-x-1.5 text-[10px] font-black tracking-wider uppercase text-cyan-300">
                      <Play className="w-3 h-3 fill-cyan-300 text-cyan-300" />
                      <span>Event Highlight #{idx + 1}</span>
                    </span>
                    <span className="text-[10px] text-slate-300 font-semibold truncate max-w-[200px] flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span className="truncate">{vid.title}</span>
                    </span>
                  </div>
                  <div className="relative w-full aspect-video bg-black">
                    <iframe
                      src={vid.embedUrl}
                      title={vid.title}
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Signature Blue SVG Wave Curve Divider (Transitioning to Light Body) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20">
        <svg
          className="relative block w-full h-16 sm:h-24 lg:h-28 text-[#F4F7FE]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

    </section>
  );
};

