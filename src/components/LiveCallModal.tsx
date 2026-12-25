import { useEffect, useState } from 'react';
import { Mic, MicOff, PhoneOff, Volume2, VolumeX } from 'lucide-react';
import type { AdvisorProfile } from '../data/advisors';
import { AdvisorAvatar } from './AdvisorAvatar';

interface LiveCallModalProps {
  advisor: AdvisorProfile;
  onClose: () => void;
}

export function LiveCallModal({ advisor, onClose }: LiveCallModalProps) {
  const [seconds, setSeconds] = useState(0);
  const [connected, setConnected] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);

  useEffect(() => {
    const connectTimer = setTimeout(() => {
      setConnected(true);
    }, 1500);
    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    if (!connected) return;
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [connected]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#190915]/92 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Calling ${advisor.name}`}
    >
      <div className="animate-sheet-up w-full max-w-[360px] rounded-[28px] bg-gradient-to-b from-[#4d0f33] via-[#2f0a21] to-[#1a0714] text-white px-6 py-10 text-center shadow-2xl border border-white/10">
        <p className="text-xs font-medium text-pink-200/90">
          Mobile Call Help Center
        </p>

        <div className="relative mx-auto mt-8 w-32 h-32 flex items-center justify-center">
          <span
            className="animate-call-ripple absolute inset-0 rounded-full border-2 border-[#ff5ea8]/60"
            aria-hidden="true"
          />
          <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-white/20 shadow-xl">
            <AdvisorAvatar
              advisor={advisor}
              size="modal"
              className="w-full h-full"
            />
          </div>
        </div>

        <h2 className="mt-6 font-display text-2xl font-bold">{advisor.name}</h2>
        <p className="mt-1 text-sm text-pink-200/80">{advisor.role}</p>

        <p className="mt-4 font-mono text-lg font-semibold text-[#ffe24d] tabular-nums">
          {connected ? `${mins}:${secs}` : 'Connecting...'}
        </p>
        <p className="mt-1 text-xs text-white/60 tabular-nums">
          {advisor.demoPhone}
        </p>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className={`w-14 h-14 rounded-full flex flex-col items-center justify-center transition-colors ${
              muted
                ? 'bg-white text-[#2f0a21]'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
            aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
          >
            {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-16 h-16 rounded-full bg-[#e11d48] hover:bg-[#be123c] active:scale-95 text-white flex items-center justify-center shadow-lg transition-all"
            aria-label="End call"
          >
            <PhoneOff className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => setSpeaker((sp) => !sp)}
            className={`w-14 h-14 rounded-full flex flex-col items-center justify-center transition-colors ${
              speaker
                ? 'bg-white text-[#2f0a21]'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
            aria-label={speaker ? 'Turn speaker off' : 'Turn speaker on'}
          >
            {speaker ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>
        </div>

        <p className="mt-7 text-[11px] text-white/50">
          Simulated in-app call preview
        </p>
      </div>
    </div>
  );
}
