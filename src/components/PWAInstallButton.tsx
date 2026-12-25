import { useState } from 'react';
import { Download, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { withBase } from '../utils/assetUrl';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-sm border border-white/25 text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffcf26]"
        aria-label="Install app shortcut on home screen"
      >
        <Download className="w-3.5 h-3.5 text-[#ffcf26] shrink-0" />
        <span>Install App</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-[2px] p-0 sm:p-4 text-left"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Add app shortcut to home screen"
        >
          <div
            className="animate-sheet-up w-full sm:max-w-[380px] rounded-t-[24px] sm:rounded-[24px] bg-white text-[#1f1024] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#8e1554] via-[#df086a] to-[#ff6a00] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={withBase('/pwa-192x192.png')}
                  alt="Call Help icon"
                  className="w-10 h-10 rounded-xl shadow-sm"
                />
                <div>
                  <h2 className="font-display font-bold text-base leading-tight">
                    Install Call Help
                  </h2>
                  <p className="text-[11px] text-pink-100">
                    Free Home Screen Shortcut
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
                aria-label="Close install guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {isIOS ? (
                <ol className="space-y-3 text-sm text-[#3c223e]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#fdf2f8] text-[#be0c62] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      Tap the{' '}
                      <strong className="inline-flex items-center gap-1">
                        Share <Share className="w-3.5 h-3.5 inline" />
                      </strong>{' '}
                      button at the bottom of Safari.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#fdf2f8] text-[#be0c62] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      Scroll down and tap <strong>Add to Home Screen</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#fdf2f8] text-[#be0c62] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>
                      Tap <strong>Add</strong> in the top-right corner to place
                      the shortcut on your phone.
                    </span>
                  </li>
                </ol>
              ) : (
                <ol className="space-y-3 text-sm text-[#3c223e]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#fdf2f8] text-[#be0c62] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      Open your browser menu{' '}
                      <MoreVertical className="w-3.5 h-3.5 inline text-[#6b4d62]" />{' '}
                      in the top-right corner.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#fdf2f8] text-[#be0c62] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      Tap <strong>Install app</strong> or{' '}
                      <strong>Add to Home screen</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#fdf2f8] text-[#be0c62] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span className="inline-flex items-center gap-1 flex-wrap">
                      Confirm <Smartphone className="w-3.5 h-3.5 inline text-[#be0c62]" />{' '}
                      to launch <strong>Mobile Call Help Center</strong> directly
                      like an app.
                    </span>
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#ff9800] to-[#ff5e00] text-white font-display font-bold text-sm hover:brightness-105 active:scale-[0.98] transition-all"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
