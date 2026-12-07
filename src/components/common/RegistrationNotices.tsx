import React from 'react';
import { Lock, Mail, Download, QrCode, Calendar, MapPin } from 'lucide-react';
import { EVENT_DETAILS } from '../../data/ipvsData';

interface ExhibitorClosedNoticeProps {
  onContactClick?: () => void;
  compact?: boolean;
}

/**
 * Shared notice displayed when EXHIBITOR_REGISTRATION_CLOSED is enabled.
 */
export const ExhibitorClosedNotice: React.FC<ExhibitorClosedNoticeProps> = ({
  onContactClick,
  compact = false,
}) => {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-2xl shadow-sm text-center ${
        compact ? 'p-5 sm:p-6 space-y-3.5' : 'p-6 sm:p-8 space-y-4'
      }`}
    >
      <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
        <Lock className="w-6 h-6" />
      </div>

      <div className="space-y-1.5">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold uppercase tracking-wider">
          IPVS 2027 • Between Nov / Dec 2027
        </span>
        <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 font-heading">
          Exhibitor Bookings Closed
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Stall bookings for <strong>IPVS 2027</strong> are now closed. For urgent exhibitor assistance or future edition inquiries, please contact our organizing team.
        </p>
      </div>

      <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-2.5">
        {onContactClick ? (
          <button
            type="button"
            onClick={onContactClick}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0D327B] hover:bg-[#1E65FF] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm inline-flex items-center justify-center gap-2"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Organizing Team</span>
          </button>
        ) : (
          <a
            href="/contact-us"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0D327B] hover:bg-[#1E65FF] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm inline-flex items-center justify-center gap-2"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Organizing Team</span>
          </a>
        )}
      </div>
    </div>
  );
};

interface VisitorQrPassNoticeProps {
  compact?: boolean;
  exhibitorName?: string;
  exhibitorStall?: string;
}

/**
 * Shared QR code pass view displayed when VISITOR_FORM_DISABLED is enabled.
 */
export const VisitorQrPassNotice: React.FC<VisitorQrPassNoticeProps> = ({
  compact = false,
  exhibitorName,
  exhibitorStall,
}) => {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-2xl shadow-sm text-center ${
        compact ? 'p-5 sm:p-6 space-y-3.5' : 'p-6 sm:p-8 space-y-4'
      }`}
    >
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1E65FF] text-[10px] font-extrabold uppercase tracking-wider">
          <QrCode className="w-3.5 h-3.5" />
          <span>Instant Visitor Registration</span>
        </div>
        <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 font-heading pt-1">
          Scan QR Code to Register
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          {exhibitorName
            ? `Invited by ${exhibitorName}${exhibitorStall ? ` (${exhibitorStall})` : ''}. Scan the QR code below with your phone camera to complete your complimentary Trade Visitor Pass.`
            : 'Scan the QR code below with your phone camera to complete your complimentary Trade Visitor Pass for IPVS 2027.'}
        </p>
      </div>

      {/* High-Resolution QR Code Display */}
      <div className="mx-auto w-56 h-56 sm:w-64 sm:h-64 p-3 bg-white rounded-2xl border-2 border-slate-200 shadow-md flex items-center justify-center">
        <img
          src="/images/visitor-qr-code.png"
          alt="Scan QR Code to Register for IPVS 2027"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-500 font-medium">
        <span className="inline-flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-[#1E65FF]" />
          {EVENT_DETAILS.dates}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#1E65FF]" />
          {EVENT_DETAILS.venue}
        </span>
      </div>

      <div className="pt-1">
        <a
          href="/images/qr-code.pdf"
          download="IPVS-2026-Visitor-Registration-QR.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors border border-slate-200"
        >
          <Download className="w-3.5 h-3.5 text-[#1E65FF]" />
          <span>Download QR Code (PDF)</span>
        </a>
      </div>
    </div>
  );
};
