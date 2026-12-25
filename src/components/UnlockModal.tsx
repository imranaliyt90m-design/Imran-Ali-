import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Crown,
  ExternalLink,
  Landmark,
  Lock,
  Smartphone,
  X,
} from 'lucide-react';
import {
  OFFER_PRICING,
  UPI_PAYMENT,
  type AdvisorProfile,
} from '../data/advisors';
import { AdvisorAvatar } from './AdvisorAvatar';
import { withBase } from '../utils/assetUrl';

export type UnlockMode =
  | { type: 'all' }
  | { type: 'single'; advisor: AdvisorProfile };

interface UnlockModalProps {
  mode: UnlockMode;
  onClose: () => void;
  onSwitchToAll: () => void;
  onConfirmUnlock: (mode: UnlockMode) => void;
}

type PaymentMethod = 'UPI' | 'Card' | 'NetBanking';

export function UnlockModal({
  mode,
  onClose,
  onSwitchToAll,
  onConfirmUnlock,
}: UnlockModalProps) {
  const [method, setMethod] = useState<PaymentMethod>('UPI');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [utr, setUtr] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);

  const isAll = mode.type === 'all';
  const price = isAll ? OFFER_PRICING.allPrice : OFFER_PRICING.singlePrice;
  const mrp = isAll ? OFFER_PRICING.allMrp : OFFER_PRICING.singleMrp;
  const noteText = isAll
    ? 'Mobile Call Help Center - All 30 Profiles'
    : `Mobile Call Help Center - ${mode.advisor.name}`;
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(
    UPI_PAYMENT.id
  )}&pn=${encodeURIComponent(UPI_PAYMENT.payeeName)}&am=${price}&cu=INR&tn=${encodeURIComponent(
    noteText
  )}`;

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_PAYMENT.id);
    } catch {
      // Clipboard fallback unavailable in restricted frames
    }
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name to continue.');
      return;
    }
    if (trimmedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (method === 'UPI' && utr.trim().length < 6) {
      setError('Please enter your UPI Transaction / UTR ID after paying.');
      return;
    }
    setError('');
    onConfirmUnlock(mode);
    setCompleted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isAll ? 'Unlock all 30 profiles' : `Unlock ${mode.advisor.name}`}
    >
      <div
        className="animate-sheet-up w-full sm:max-w-[440px] bg-white rounded-t-[24px] sm:rounded-[24px] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top gradient header */}
        <div className="relative bg-gradient-to-r from-[#8e1554] via-[#c40f67] to-[#e4532c] text-white px-5 pt-5 pb-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3.5 top-3.5 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {isAll ? (
            <div className="pr-10">
              <div className="flex items-center gap-2 text-[#ffe24d]">
                <Crown className="w-5 h-5 fill-[#ffe24d]" />
                <span className="text-xs font-bold tracking-wide">
                  All 30 Offer
                </span>
              </div>
              <h2 className="mt-1 font-display text-xl font-bold leading-tight">
                Unlock All 30 Profiles
              </h2>
              <p className="mt-1 text-xs text-pink-100">
                Scan QR &amp; pay via UPI for Mobile Call Help Center access.
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-3 pr-10">
              <AdvisorAvatar
                advisor={mode.advisor}
                size="sm"
                className="w-12 h-12 rounded-xl shrink-0 ring-2 ring-white/40"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#ffe24d] flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Single Profile Unlock
                </p>
                <h2 className="font-display text-xl font-bold truncate">
                  {mode.advisor.name}
                </h2>
                <p className="text-xs text-pink-100 truncate">
                  {mode.advisor.role} · {mode.advisor.languages}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-4">
          {completed ? (
            <div className="text-center py-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#1f1024]">
                {isAll ? 'All 30 Profiles Unlocked' : `${mode.advisor.name} Unlocked`}
              </h3>
              <p className="mt-1.5 text-sm text-[#5d475e] leading-relaxed">
                {isAll
                  ? 'You can now tap WhatsApp, Call, or View Details on any advisor card.'
                  : `You now have direct WhatsApp, Call, and profile details access for ${mode.advisor.name}.`}
              </p>
              {method === 'UPI' && utr.trim() && (
                <p className="mt-3 text-xs text-[#4b354b] bg-[#fdf2f8] rounded-xl px-3 py-2 tabular-nums">
                  Submitted UTR / Ref ID:{' '}
                  <span className="font-mono font-semibold text-[#be0c62]">
                    {utr.trim()}
                  </span>
                </p>
              )}
              <button
                type="button"
                onClick={onClose}
                className="mt-5 w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#ff9800] to-[#ff5e00] text-white font-display font-bold text-sm hover:brightness-105 active:scale-[0.98] transition-all"
              >
                Continue to Directory
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Price summary bar */}
              <div className="rounded-xl bg-[#fdf2f8] p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-[#6f4a62]">
                    {isAll
                      ? 'Complete Access (30 Profiles)'
                      : `Direct Access (${mode.advisor.name})`}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9d174d] font-medium">
                    Pay via UPI QR · {UPI_PAYMENT.id}
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <span className="block text-xs line-through text-[#8c687e]">
                    ₹{mrp.toLocaleString('en-IN')}
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#be0c62] leading-none">
                    ₹{price}
                  </span>
                </div>
              </div>

              {/* Upgrade hint on single mode */}
              {!isAll && (
                <button
                  type="button"
                  onClick={onSwitchToAll}
                  className="w-full rounded-xl bg-[#fff7ed] hover:bg-[#ffedd5] text-left px-3.5 py-2.5 flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#9a3412]">
                    <Crown className="w-4 h-4 text-[#ea580c] shrink-0" />
                    Unlock all 30 profiles for just ₹100 more
                  </span>
                  <span className="text-xs font-bold text-[#ea580c] tabular-nums shrink-0 ml-2">
                    ₹{OFFER_PRICING.allPrice}
                  </span>
                </button>
              )}

              {/* Payment method segmented selector */}
              <div>
                <p className="text-xs font-semibold text-[#3c223e] mb-1.5">
                  Payment Method
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'UPI', label: 'UPI QR', icon: Smartphone },
                      { id: 'Card', label: 'Card', icon: CreditCard },
                      { id: 'NetBanking', label: 'Bank', icon: Landmark },
                    ] as const
                  ).map(({ id, label, icon: Icon }) => {
                    const active = method === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setMethod(id);
                          setError('');
                        }}
                        className={`min-h-[42px] rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          active
                            ? 'border-[#d6106b] bg-[#fdf2f8] text-[#be0c62]'
                            : 'border-[#ecdce4] bg-white text-[#5d475e] hover:bg-[#faf5f8]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* UPI QR Payment Section */}
              {method === 'UPI' ? (
                <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5 text-center space-y-3">
                  <p className="text-xs font-bold text-[#0f172a]">
                    Scan QR to Pay ₹{price}
                  </p>

                  {!qrFailed ? (
                    <div className="mx-auto w-[196px] h-[196px] sm:w-[210px] sm:h-[210px] rounded-2xl overflow-hidden bg-white shadow-sm border border-[#e2e8f0] p-1">
                      <img
                        src={withBase(UPI_PAYMENT.qrImage)}
                        alt={`UPI QR Code for ${UPI_PAYMENT.id}`}
                        referrerPolicy="no-referrer"
                        onError={() => setQrFailed(true)}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                  ) : (
                    <div className="mx-auto w-[196px] h-[120px] rounded-2xl bg-white border border-dashed border-[#cbd5e1] flex flex-col items-center justify-center px-3 text-xs text-[#475569]">
                      <Smartphone className="w-6 h-6 text-[#0284c7] mb-1" />
                      <span>Use UPI ID below to pay ₹{price}</span>
                    </div>
                  )}

                  {/* UPI ID + Copy */}
                  <div className="flex items-center justify-between gap-2 bg-white border border-[#e2e8f0] rounded-xl px-3 py-2">
                    <div className="text-left min-w-0">
                      <span className="block text-[10px] text-[#64748b]">
                        UPI ID
                      </span>
                      <span className="block font-mono text-sm font-bold text-[#0f172a] truncate">
                        {UPI_PAYMENT.id}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="shrink-0 min-h-[34px] px-3 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {copiedUpi ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#4ade80]" />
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

                  {/* Direct UPI App button */}
                  <a
                    href={upiDeepLink}
                    className="w-full min-h-[42px] rounded-xl bg-[#002970] hover:bg-[#001f54] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Open UPI App to Pay ₹{price}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <div className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3.5 text-xs text-[#475569] leading-relaxed">
                  Direct online {method} checkout is not connected yet. Please
                  select <strong>UPI QR</strong> to pay directly to{' '}
                  <span className="font-mono font-semibold text-[#0f172a]">
                    {UPI_PAYMENT.id}
                  </span>
                  .
                </div>
              )}

              {/* User fields */}
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-[#3c223e] mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-h-[42px] rounded-xl border border-[#e9d2de] bg-white px-3.5 text-sm text-[#1f1024] placeholder:text-[#9c8295] focus:outline-none focus:border-[#d6106b] focus:ring-2 focus:ring-[#d6106b]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-[#3c223e] mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit WhatsApp / calling number"
                    className="w-full min-h-[42px] rounded-xl border border-[#e9d2de] bg-white px-3.5 text-sm text-[#1f1024] placeholder:text-[#9c8295] tabular-nums focus:outline-none focus:border-[#d6106b] focus:ring-2 focus:ring-[#d6106b]/20"
                  />
                </div>
                {method === 'UPI' && (
                  <div>
                    <label
                      htmlFor="booking-utr"
                      className="block text-xs font-semibold text-[#3c223e] mb-1"
                    >
                      UPI Transaction / UTR ID
                    </label>
                    <input
                      id="booking-utr"
                      type="text"
                      value={utr}
                      onChange={(e) => setUtr(e.target.value)}
                      placeholder="Enter 12-digit UTR after payment"
                      className="w-full min-h-[42px] rounded-xl border border-[#e9d2de] bg-white px-3.5 text-sm text-[#1f1024] placeholder:text-[#9c8295] font-mono tabular-nums focus:outline-none focus:border-[#d6106b] focus:ring-2 focus:ring-[#d6106b]/20"
                    />
                  </div>
                )}
              </div>

              {error && (
                <p className="text-xs font-medium text-[#b91c1c] bg-[#fef2f2] rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#ff9900] to-[#ff5e00] hover:brightness-105 active:scale-[0.98] text-white font-display font-bold text-[15px] shadow-[0_6px_18px_rgba(255,102,0,0.3)] transition-all tabular-nums"
              >
                {method === 'UPI'
                  ? `I Have Paid ₹${price} — Unlock`
                  : `Confirm & Unlock ₹${price}`}
              </button>

              <p className="text-[11px] text-center text-[#7c6175] leading-relaxed">
                After paying to <span className="font-mono">{UPI_PAYMENT.id}</span>,
                enter your UTR ID above. Automatic bank verification is not
                connected, so unlocks are saved locally in your browser.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
