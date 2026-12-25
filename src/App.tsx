import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronUp,
  Crown,
  Search,
  X,
} from 'lucide-react';
import {
  ADVISOR_CATEGORIES,
  ADVISORS,
  HERO_BANNER_IMAGE,
  OFFER_PRICING,
  type AdvisorCategory,
  type AdvisorProfile,
} from './data/advisors';
import { ProfileCard } from './components/ProfileCard';
import { UnlockModal, type UnlockMode } from './components/UnlockModal';
import { AdvisorDetailModal } from './components/AdvisorDetailModal';
import { LiveCallModal } from './components/LiveCallModal';
import { WhatsAppChatModal } from './components/WhatsAppChatModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { withBase } from './utils/assetUrl';

const STORAGE_KEY = 'pchd_unlocked_profiles_v1';

interface StoredUnlockState {
  allUnlocked: boolean;
  ids: number[];
}

function loadUnlockState(): StoredUnlockState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { allUnlocked: false, ids: [] };
    const parsed = JSON.parse(raw) as Partial<StoredUnlockState>;
    return {
      allUnlocked: Boolean(parsed.allUnlocked),
      ids: Array.isArray(parsed.ids)
        ? parsed.ids.filter((id): id is number => typeof id === 'number')
        : [],
    };
  } catch {
    return { allUnlocked: false, ids: [] };
  }
}

export default function App() {
  const [unlockState, setUnlockState] = useState<StoredUnlockState>(loadUnlockState);
  const [activeCategory, setActiveCategory] = useState<
    'All' | AdvisorCategory | 'Unlocked'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  // Active modals
  const [unlockModal, setUnlockModal] = useState<UnlockMode | null>(null);
  const [detailAdvisor, setDetailAdvisor] = useState<AdvisorProfile | null>(null);
  const [callingAdvisor, setCallingAdvisor] = useState<AdvisorProfile | null>(null);
  const [chatAdvisor, setChatAdvisor] = useState<AdvisorProfile | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockState));
    } catch {
      // Ignore storage quota errors
    }
  }, [unlockState]);

  const isAdvisorUnlocked = (id: number) =>
    unlockState.allUnlocked || unlockState.ids.includes(id);

  const unlockedCount = unlockState.allUnlocked
    ? ADVISORS.length
    : unlockState.ids.length;

  const filteredAdvisors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ADVISORS.filter((advisor) => {
      if (activeCategory === 'Unlocked' && !isAdvisorUnlocked(advisor.id)) {
        return false;
      }
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Unlocked' &&
        advisor.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        advisor.name.toLowerCase().includes(q) ||
        advisor.city.toLowerCase().includes(q) ||
        advisor.languages.toLowerCase().includes(q) ||
        advisor.role.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery, unlockState]);

  const handleConfirmUnlock = (mode: UnlockMode) => {
    if (mode.type === 'all') {
      setUnlockState({
        allUnlocked: true,
        ids: ADVISORS.map((a) => a.id),
      });
    } else {
      setUnlockState((prev) => {
        if (prev.ids.includes(mode.advisor.id)) return prev;
        const nextIds = [...prev.ids, mode.advisor.id];
        return {
          allUnlocked: nextIds.length >= ADVISORS.length,
          ids: nextIds,
        };
      });
    }
  };

  const handleWhatsApp = (advisor: AdvisorProfile) => {
    if (isAdvisorUnlocked(advisor.id)) {
      setDetailAdvisor(null);
      setCallingAdvisor(null);
      setChatAdvisor(advisor);
    } else {
      setDetailAdvisor(null);
      setUnlockModal({ type: 'single', advisor });
    }
  };

  const handleCall = (advisor: AdvisorProfile) => {
    if (isAdvisorUnlocked(advisor.id)) {
      setDetailAdvisor(null);
      setChatAdvisor(null);
      setCallingAdvisor(advisor);
    } else {
      setDetailAdvisor(null);
      setUnlockModal({ type: 'single', advisor });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetDemoUnlocks = () => {
    setUnlockState({ allUnlocked: false, ids: [] });
    if (activeCategory === 'Unlocked') setActiveCategory('All');
  };

  return (
    <div className="min-h-screen bg-[#fce4ec] text-[#1f1024] pb-24">
      <OfflineIndicator />
      {/* HERO SECTION (Matches video framing, colors, typography & offer card) */}
      <section className="relative w-full overflow-hidden bg-[#551138]">
        {!heroImageFailed && (
          <img
            src={withBase(HERO_BANNER_IMAGE)}
            alt="Mobile Call Help Center banner"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[50%_20%] sm:object-[50%_22%]"
          />
        )}

        {/* Measured warm burgundy-to-magenta scrim for strong contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(66,10,38,0.34) 0%, rgba(114,16,66,0.58) 50%, rgba(96,10,56,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(155,20,88,0.12) 0%, rgba(45,8,28,0.68) 100%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-14 pb-10 sm:pt-20 sm:pb-14 text-center flex flex-col items-center">
          <div className="absolute right-3.5 top-3.5 sm:right-6 sm:top-5">
            <PWAInstallButton />
          </div>

          <p className="font-display font-bold text-white text-[18px] sm:text-2xl tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
            Mobile Call
          </p>

          <h1 className="mt-0.5 font-display font-extrabold text-[#ffcf26] text-[42px] sm:text-[58px] lg:text-[64px] leading-[1.05] tracking-[-0.02em] drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)]">
            Help Center
          </h1>

          <p className="mt-3 text-white text-[13.5px] sm:text-base font-medium leading-snug max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            Mobile Issues · Quick Call Support · Clear Guidance
          </p>

          <button
            type="button"
            onClick={() => setUnlockModal({ type: 'all' })}
            className="mt-5 sm:mt-6 min-h-[48px] px-7 sm:px-9 rounded-full bg-gradient-to-r from-[#ff8f00] via-[#ff5500] to-[#e91e63] hover:brightness-105 active:scale-[0.98] text-white font-display font-bold text-[15px] sm:text-base shadow-[0_8px_24px_rgba(233,30,99,0.45)] transition-all whitespace-nowrap"
          >
            Book Now &amp; Get Free Call Help
          </button>

          {/* All 30 Offer Glass Card */}
          <button
            type="button"
            onClick={() => setUnlockModal({ type: 'all' })}
            className="mt-6 sm:mt-7 w-[178px] sm:w-[216px] rounded-[20px] px-5 py-4 sm:py-5 border border-pink-200/40 bg-gradient-to-b from-[#d10f6d]/85 to-[#800a48]/92 backdrop-blur-sm shadow-[0_12px_30px_rgba(0,0,0,0.32)] hover:scale-[1.02] active:scale-[0.99] transition-transform flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffcf26]"
          >
            <Crown className="w-7 h-7 text-[#ffcf26] fill-[#ffcf26] drop-shadow-sm" />
            <span className="mt-1.5 font-display text-[13px] sm:text-sm font-bold text-white tracking-wide">
              All 30 Offer
            </span>
            <span className="mt-0.5 font-display text-[42px] sm:text-[48px] font-extrabold text-[#ffcf26] leading-none tabular-nums drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
              ₹{OFFER_PRICING.allPrice}
            </span>
            <span className="mt-1.5 text-[13px] sm:text-sm text-pink-100/85 line-through tabular-nums">
              ₹{OFFER_PRICING.allMrp.toLocaleString('en-IN')}
            </span>
          </button>
        </div>
      </section>

      {/* DIRECTORY CONTENT */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-7">
        {/* Compact search & category filter bar (subtle so Anjali peeks cleanly above the fold on mobile) */}
        <div className="mb-4 sm:mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {ADVISOR_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const label =
                category === 'All'
                  ? 'All 30'
                  : category === 'Unlocked'
                  ? `Unlocked (${unlockedCount})`
                  : category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#c90d67] text-white shadow-sm'
                      : 'bg-white/80 text-[#5a354e] hover:bg-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-[#9a728a] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, city, mobile help..."
              aria-label="Search advisors"
              className="w-full min-h-[38px] rounded-full bg-white/95 pl-9 pr-8 text-xs text-[#1f1024] placeholder:text-[#9a728a] shadow-[0_2px_8px_rgba(160,18,88,0.06)] focus:outline-none focus:ring-2 focus:ring-[#df086a]/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9a728a] hover:text-[#1f1024]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* All 30 Profile Cards Grid */}
        {filteredAdvisors.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-[0_3px_16px_rgba(160,18,88,0.08)]">
            <p className="font-display font-bold text-lg text-[#1f1024]">
              No matching advisors found
            </p>
            <p className="mt-1 text-sm text-[#6b4d62]">
              Try clearing your search or switching back to All 30 profiles.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 min-h-[42px] px-5 rounded-xl bg-[#df086a] text-white text-sm font-semibold hover:brightness-105"
            >
              Show All 30 Profiles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {filteredAdvisors.map((advisor) => (
              <ProfileCard
                key={advisor.id}
                advisor={advisor}
                isUnlocked={isAdvisorUnlocked(advisor.id)}
                onOpenDetail={setDetailAdvisor}
                onWhatsApp={handleWhatsApp}
                onCall={handleCall}
                onUnlock={(selected) =>
                  setUnlockModal({ type: 'single', advisor: selected })
                }
              />
            ))}
          </div>
        )}

        {/* Bottom CTA Banner Card (Matches video 00:27 after Payal) */}
        <section className="mt-6 sm:mt-8">
          <button
            type="button"
            onClick={() => setUnlockModal({ type: 'all' })}
            className="w-full rounded-[20px] px-6 py-6 sm:py-8 text-center text-white bg-gradient-to-r from-[#ff8a00] via-[#ff4b4b] to-[#db0a68] shadow-[0_10px_28px_rgba(219,10,104,0.28)] hover:brightness-105 active:scale-[0.99] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#db0a68] focus-visible:ring-offset-2"
          >
            {unlockState.allUnlocked ? (
              <>
                <span className="inline-flex items-center gap-2 font-display font-extrabold text-xl sm:text-2xl leading-tight">
                  <CheckCircle2 className="w-6 h-6" />
                  All 30 Profiles Unlocked
                </span>
                <span className="block mt-1.5 text-sm sm:text-base font-medium text-white/95">
                  Tap WhatsApp, Call, or View Details on any advisor card above
                </span>
              </>
            ) : (
              <>
                <span className="block font-display font-extrabold text-[19px] sm:text-2xl leading-snug">
                  Unlock All 30 Profiles &amp; Get Free Call Help
                </span>
                <span className="block mt-1.5 text-sm sm:text-base font-medium text-white/95 tabular-nums">
                  Get Full Calling Help Access ₹{OFFER_PRICING.allPrice}
                </span>
              </>
            )}
          </button>
        </section>

        {/* Quiet Footer */}
        <footer className="mt-6 pb-4 text-center text-xs text-[#7d526b] space-y-1.5">
          <p>
            Mobile Call Help Center · 30 Advisor Profiles · Preview Mode
          </p>
          {unlockedCount > 0 && (
            <button
              type="button"
              onClick={resetDemoUnlocks}
              className="underline underline-offset-2 hover:text-[#be0c62] font-medium"
            >
              Reset Demo Unlocks ({unlockedCount}/30)
            </button>
          )}
        </footer>
      </main>

      {/* FLOATING "Top" BUTTON (Matches video bottom-right circular magenta button) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed right-3.5 bottom-[82px] sm:right-6 sm:bottom-[86px] z-30 w-[50px] h-[50px] rounded-full bg-[#e60a70] hover:bg-[#c90762] active:scale-95 text-white shadow-[0_6px_18px_rgba(230,10,112,0.45)] flex flex-col items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronUp className="w-5 h-5 -mb-0.5" strokeWidth={2.8} />
        <span className="text-[10px] font-bold leading-none">Top</span>
      </button>

      {/* STICKY BOTTOM BAR (Matches video black offer bar + orange Pay Now button) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#08080a]/96 backdrop-blur-md text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3">
          {unlockState.allUnlocked ? (
            <>
              <div className="min-w-0">
                <p className="font-display font-bold text-base sm:text-lg leading-tight text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5 text-[#4ade80] shrink-0" />
                  <span className="truncate">All 30 Profiles Active</span>
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-300 truncate">
                  Direct WhatsApp &amp; Call access unlocked
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToTop}
                className="shrink-0 min-h-[44px] px-6 sm:px-8 rounded-xl bg-gradient-to-r from-[#ff9800] to-[#ff5e00] hover:brightness-105 active:scale-[0.98] text-white font-display font-bold text-[15px] shadow-[0_4px_14px_rgba(255,102,0,0.4)] transition-all whitespace-nowrap"
              >
                Browse All
              </button>
            </>
          ) : (
            <>
              <div className="min-w-0">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="font-display font-extrabold text-[22px] sm:text-2xl leading-none text-white">
                    ₹{OFFER_PRICING.allPrice}
                  </span>
                  <span className="text-xs sm:text-sm text-neutral-400 line-through">
                    ₹{OFFER_PRICING.allMrp.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-tight truncate">
                  <span className="font-bold text-[#ff8a00]">Hurry Up!!!</span>{' '}
                  <span className="text-neutral-200">Limited slots available</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setUnlockModal({ type: 'all' })}
                className="shrink-0 min-h-[44px] px-7 sm:px-10 rounded-xl bg-gradient-to-r from-[#ff9900] to-[#ff5e00] hover:brightness-105 active:scale-[0.98] text-white font-display font-bold text-[15px] shadow-[0_4px_16px_rgba(255,102,0,0.4)] transition-all whitespace-nowrap"
              >
                Pay Now
              </button>
            </>
          )}
        </div>
      </div>

      {/* MODALS */}
      {unlockModal && (
        <UnlockModal
          mode={unlockModal}
          onClose={() => setUnlockModal(null)}
          onSwitchToAll={() => setUnlockModal({ type: 'all' })}
          onConfirmUnlock={handleConfirmUnlock}
        />
      )}

      {detailAdvisor && (
        <AdvisorDetailModal
          advisor={detailAdvisor}
          isUnlocked={isAdvisorUnlocked(detailAdvisor.id)}
          onClose={() => setDetailAdvisor(null)}
          onWhatsApp={handleWhatsApp}
          onCall={handleCall}
          onUnlockSingle={(advisor) => {
            setDetailAdvisor(null);
            setUnlockModal({ type: 'single', advisor });
          }}
          onUnlockAll={() => {
            setDetailAdvisor(null);
            setUnlockModal({ type: 'all' });
          }}
        />
      )}

      {callingAdvisor && (
        <LiveCallModal
          advisor={callingAdvisor}
          onClose={() => setCallingAdvisor(null)}
        />
      )}

      {chatAdvisor && (
        <WhatsAppChatModal
          advisor={chatAdvisor}
          onClose={() => setChatAdvisor(null)}
          onSwitchToCall={(advisor) => {
            setChatAdvisor(null);
            setCallingAdvisor(advisor);
          }}
        />
      )}
    </div>
  );
}
