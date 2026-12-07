import React from 'react';
import { Calendar, Ticket, Building2, Sparkles } from 'lucide-react';

interface CountdownBannerProps {
  onOpenModal: (mode: 'exhibitor' | 'visitor' | 'contact') => void;
}

export const CountdownBanner: React.FC<CountdownBannerProps> = ({ onOpenModal }) => {
  return (
    <section className="py-8 bg-[#F4F7FE]">
      <div className="max-w-[98%] 2xl:max-w-[1600px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#1E65FF] via-[#0D47A1] to-[#1E65FF] text-white p-8 sm:p-12 shadow-2xl shadow-[#1E65FF]/30 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#00D2FF]">
                <Sparkles className="w-4 h-4" />
                <span>Next Edition • HITEX Hyderabad</span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight font-heading">
                IPVS 2027 — Between Nov / Dec 2027
              </h3>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
                Following the overwhelming success of IPVS 2026, pre-register your interest early for 2027 stall bookings and complimentary trade visitor passes.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => onOpenModal('exhibitor')}
                  className="px-6 py-3 rounded-xl bg-white text-[#1E65FF] font-extrabold text-xs tracking-wider uppercase hover:bg-slate-100 transition-all shadow-md flex items-center"
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Book 2027 Stall Interest
                </button>
                <button
                  onClick={() => onOpenModal('visitor')}
                  className="px-6 py-3 rounded-xl bg-[#0A192F]/70 hover:bg-[#0A192F] text-white border border-white/25 font-extrabold text-xs tracking-wider uppercase transition-all shadow-md flex items-center"
                >
                  <Ticket className="w-4 h-4 mr-2" />
                  Pre-Register Visitor Pass
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 bg-white/15 backdrop-blur-md rounded-2xl border border-white/25 text-center space-y-2">
                <Calendar className="w-8 h-8 text-[#00D2FF] mx-auto" />
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-200">
                  Upcoming Exhibition Schedule
                </p>
                <p className="text-2xl sm:text-3xl font-black text-white font-heading">
                  Between Nov / Dec 2027
                </p>
                <p className="text-xs text-slate-200">
                  HITEX Exhibition Centre, Hyderabad, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
