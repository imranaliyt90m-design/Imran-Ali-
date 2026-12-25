import { CheckCircle2, Lock, Phone } from 'lucide-react';
import { OFFER_PRICING, type AdvisorProfile } from '../data/advisors';
import { AdvisorAvatar } from './AdvisorAvatar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProfileCardProps {
  advisor: AdvisorProfile;
  isUnlocked: boolean;
  onOpenDetail: (advisor: AdvisorProfile) => void;
  onWhatsApp: (advisor: AdvisorProfile) => void;
  onCall: (advisor: AdvisorProfile) => void;
  onUnlock: (advisor: AdvisorProfile) => void;
}

export function ProfileCard({
  advisor,
  isUnlocked,
  onOpenDetail,
  onWhatsApp,
  onCall,
  onUnlock,
}: ProfileCardProps) {
  return (
    <article className="group bg-white rounded-[18px] p-2.5 sm:p-3 shadow-[0_3px_16px_rgba(160,18,88,0.08)] flex items-center gap-3 sm:gap-3.5 transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(160,18,88,0.14)]">
      {/* Left portrait thumbnail */}
      <button
        type="button"
        onClick={() => onOpenDetail(advisor)}
        className="shrink-0 w-[86px] h-[108px] sm:w-[96px] sm:h-[118px] rounded-[12px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e80a75] focus-visible:ring-offset-2"
        aria-label={`View ${advisor.name}'s profile details`}
      >
        <AdvisorAvatar advisor={advisor} className="w-full h-full" size="card" />
      </button>

      {/* Middle name area */}
      <div className="min-w-0 flex-1 flex flex-col justify-center">
        <button
          type="button"
          onClick={() => onOpenDetail(advisor)}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e80a75] rounded-md"
        >
          <h3 className="font-display font-bold text-[#1f1024] text-[16px] sm:text-[17px] leading-snug tracking-[-0.01em] group-hover:text-[#be0c62] transition-colors">
            {advisor.name}
          </h3>
          {isUnlocked && (
            <p className="mt-0.5 text-[11px] font-semibold text-[#0e8a45] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Unlocked</span>
            </p>
          )}
        </button>
      </div>

      {/* Right button cluster (matches video layout 1:1) */}
      <div className="shrink-0 w-[144px] sm:w-[156px] flex flex-col gap-1.5">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onWhatsApp(advisor)}
            className="min-h-[50px] rounded-[11px] bg-[#14a44d] hover:bg-[#118c41] active:scale-[0.97] text-white flex flex-col items-center justify-center gap-0.5 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14a44d] focus-visible:ring-offset-2"
            aria-label={`WhatsApp ${advisor.name}`}
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
              WhatsApp
            </span>
          </button>

          <button
            type="button"
            onClick={() => onCall(advisor)}
            className="min-h-[50px] rounded-[11px] bg-[#ec0874] hover:bg-[#cf0766] active:scale-[0.97] text-white flex flex-col items-center justify-center gap-0.5 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ec0874] focus-visible:ring-offset-2"
            aria-label={`Call ${advisor.name}`}
          >
            <Phone className="w-[18px] h-[18px]" strokeWidth={2.2} />
            <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
              Call
            </span>
          </button>
        </div>

        {isUnlocked ? (
          <button
            type="button"
            onClick={() => onOpenDetail(advisor)}
            className="min-h-[46px] w-full rounded-[11px] bg-gradient-to-r from-[#0f766e] to-[#0d9488] hover:brightness-105 active:scale-[0.98] text-white flex flex-col items-center justify-center px-2 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d9488] focus-visible:ring-offset-2"
          >
            <span className="flex items-center gap-1.5 text-[12px] font-bold leading-tight whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              View Details
            </span>
            <span className="text-[10px] text-teal-100 leading-tight tabular-nums whitespace-nowrap">
              Direct access active
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onUnlock(advisor)}
            className="min-h-[46px] w-full rounded-[11px] bg-gradient-to-r from-[#df086a] to-[#c3005e] hover:brightness-105 active:scale-[0.98] text-white flex flex-col items-center justify-center px-2 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#df086a] focus-visible:ring-offset-2"
          >
            <span className="flex items-center gap-1 text-[12px] font-bold leading-tight whitespace-nowrap">
              <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={2.4} />
              Unlock Me
            </span>
            <span className="text-[10px] leading-tight tabular-nums whitespace-nowrap mt-0.5">
              <span className="line-through text-pink-200/90 mr-1">
                ₹{OFFER_PRICING.singleMrp}
              </span>
              <span className="text-[#ffe24d] font-bold">
                Offer: ₹{OFFER_PRICING.singlePrice}
              </span>
            </span>
          </button>
        )}
      </div>
    </article>
  );
}
