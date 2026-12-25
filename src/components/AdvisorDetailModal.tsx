import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Crown,
  Globe,
  Lock,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { OFFER_PRICING, type AdvisorProfile } from '../data/advisors';
import { AdvisorAvatar } from './AdvisorAvatar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AdvisorDetailModalProps {
  advisor: AdvisorProfile;
  isUnlocked: boolean;
  onClose: () => void;
  onWhatsApp: (advisor: AdvisorProfile) => void;
  onCall: (advisor: AdvisorProfile) => void;
  onUnlockSingle: (advisor: AdvisorProfile) => void;
  onUnlockAll: () => void;
}

export function AdvisorDetailModal({
  advisor,
  isUnlocked,
  onClose,
  onWhatsApp,
  onCall,
  onUnlockSingle,
  onUnlockAll,
}: AdvisorDetailModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(advisor.demoPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${advisor.name} profile details`}
    >
      <div
        className="animate-sheet-up w-full sm:max-w-[440px] bg-white rounded-t-[24px] sm:rounded-[24px] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-start gap-4 p-5 bg-gradient-to-br from-[#fdf2f8] via-white to-[#fce7f3] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3.5 top-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#4b2d43] shadow-sm flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ec0874]"
            aria-label="Close profile details"
          >
            <X className="w-5 h-5" />
          </button>

          <AdvisorAvatar
            advisor={advisor}
            size="modal"
            className="w-[96px] h-[120px] rounded-2xl shrink-0 shadow-md"
          />

          <div className="min-w-0 flex-1 pr-8 pt-1">
            <p className="text-xs font-semibold text-[#be0c62]">
              {advisor.category}
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-extrabold text-[#1f1024] leading-tight">
              {advisor.name}
            </h2>
            <p className="text-sm font-medium text-[#5f4358] mt-0.5">
              {advisor.role} · {advisor.experience}
            </p>

            <div className="mt-3 space-y-1 text-xs text-[#5d475e]">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#c8186c] shrink-0" />
                <span>{advisor.city}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#c8186c] shrink-0" />
                <span>{advisor.languages}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#c8186c] shrink-0" />
                <span className="tabular-nums">{advisor.hours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-4 space-y-4">
          <div>
            <h3 className="text-xs font-bold text-[#3c223e]">About</h3>
            <p className="mt-1.5 text-sm text-[#553f54] leading-relaxed">
              {advisor.bio}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-[#3c223e]">Support Topics</h3>
            <p className="mt-1.5 text-xs text-[#6a4c62] font-medium">
              {advisor.topics.join(' · ')}
            </p>
          </div>

          {isUnlocked ? (
            <div className="space-y-3 pt-1">
              <div className="rounded-xl bg-[#f0fdf4] p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#15803d]">
                    Direct Helpline Number (Preview)
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#14532d] tabular-nums">
                    {advisor.demoPhone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="min-h-[40px] px-3 rounded-lg bg-white hover:bg-emerald-50 text-[#166534] text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onWhatsApp(advisor)}
                  className="min-h-[48px] rounded-xl bg-[#14a44d] hover:bg-[#118c41] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => onCall(advisor)}
                  className="min-h-[48px] rounded-xl bg-[#ec0874] hover:bg-[#cf0766] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 pt-1">
              <div className="rounded-xl bg-[#fdf2f8] p-3 text-xs text-[#6f4a62] flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-medium">
                  <Lock className="w-4 h-4 text-[#c8186c] shrink-0" />
                  Phone &amp; WhatsApp number is locked
                </span>
                <span className="font-mono text-[11px] text-[#9b728b] shrink-0">
                  +91 ••••• ••{String(advisor.id).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onUnlockSingle(advisor)}
                className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#df086a] to-[#c3005e] hover:brightness-105 text-white font-display font-bold text-sm flex items-center justify-center gap-2 tabular-nums transition-all"
              >
                <Lock className="w-4 h-4" />
                Unlock {advisor.name} — ₹{OFFER_PRICING.singlePrice}
                <span className="text-xs font-normal line-through text-pink-200">
                  ₹{OFFER_PRICING.singleMrp}
                </span>
              </button>

              <button
                type="button"
                onClick={onUnlockAll}
                className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#ff9800] to-[#ff5e00] hover:brightness-105 text-white font-display font-bold text-sm flex items-center justify-center gap-2 tabular-nums transition-all"
              >
                <Crown className="w-4 h-4 fill-white" />
                Unlock All 30 Profiles — ₹{OFFER_PRICING.allPrice}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
