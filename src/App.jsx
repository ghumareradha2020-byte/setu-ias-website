import React from 'react';
import CosmicGoldDustBackground from './components/CosmicGoldDustBackground';
import CompactCountdown from './components/CompactCountdown';

export default function App() {
  return (
    <div className="relative w-full max-w-[100vw] min-h-[100dvh] bg-[#1c1d3e] text-white select-none flex flex-col overflow-hidden box-border">
      <CosmicGoldDustBackground />

      <div className="h-10 sm:h-14" />

      {/* COMING SOON - madhye */}
      <main className="relative z-10 flex-1 w-full max-w-full flex flex-col items-center justify-center px-4 text-center box-border">
        <h1 className="animate-fadeUp font-bold uppercase leading-none text-white whitespace-nowrap text-[32px] tracking-[0.18em] pl-[0.18em] sm:text-5xl sm:tracking-[0.22em] sm:pl-[0.22em] md:text-6xl lg:text-7xl lg:tracking-[0.24em] lg:pl-[0.24em]">
          COMING SOON
        </h1>

        {/* Gold Line + Glow */}
        <div className="relative w-[90%] sm:w-[68%] max-w-[900px] h-6 -mt-1 flex items-center justify-center">
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_2px_rgba(251,191,36,0.9)]" />
          <div
            className="absolute left-[68%] top-1/2 -translate-y-1/2 w-16 h-8 rounded-full blur-md"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(253,224,71,0.9) 30%, rgba(245,158,11,0.4) 60%, transparent 75%)',
            }}
          />
        </div>

        <p className="relative z-10 mt-4 text-[11px] sm:text-sm tracking-[0.35em] pl-[0.35em] text-white/70 uppercase">
          Something Big Is Coming
        </p>
      </main>

      {/* Countdown + Footer */}
      <footer className="relative z-10 w-full max-w-full px-4 sm:px-6 pb-5 pt-4 flex flex-col items-center gap-4 box-border">
        <CompactCountdown days={30} />

        <div className="w-full max-w-full flex items-center justify-between gap-4 box-border">
          <p className="flex-1 min-w-0 text-[9px] sm:text-[11px] md:text-xs font-semibold tracking-[0.12em] text-stone-200/90 uppercase text-left leading-relaxed">
            WE ARE LAUNCHING OUR WEBSITE COMING SOON
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <span className="h-4 w-[2px] bg-amber-400 shrink-0" />
            <span className="text-[12px] sm:text-sm md:text-base font-extrabold tracking-[0.12em] text-white uppercase whitespace-nowrap">
              SETU IAS
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
