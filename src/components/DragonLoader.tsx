"use client";

import React, { useEffect, useState } from "react";
import { Language, PORTFOLIO_CONTENT } from "@/data/portfolio";

interface DragonLoaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onFinish: () => void;
}

export function DragonLoader({
  language,
  onLanguageChange,
  onFinish,
}: DragonLoaderProps) {
  const content = PORTFOLIO_CONTENT[language].loader;
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    const durationMs = 2650;
    let rafId = 0;
    let closeTimeout: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - linear, 2.4);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        closeTimeout = setTimeout(() => {
          onFinish();
        }, 620);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimeout) clearTimeout(closeTimeout);
    };
  }, [onFinish]);

  const handleSkip = () => {
    if (exiting) return;
    setProgress(100);
    setExiting(true);
    setTimeout(() => {
      onFinish();
    }, 420);
  };

  const stepIndex = progress < 38 ? 0 : progress < 78 ? 1 : 2;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={content.steps[stepIndex]}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#000000] px-6 py-8 text-[#F5F5F7] transition-all duration-700 ease-out ${
        exiting
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Apple Keynote Obsidian ambient titanium + Apple Blue halo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aura-drift absolute -top-28 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.22)_0%,rgba(0,0,0,0)_70%)] blur-3xl" />
        <div
          className="animate-aura-drift absolute bottom-0 right-1/4 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(147,120,255,0.16)_0%,rgba(0,0,0,0)_70%)] blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="animate-aura-drift absolute bottom-1/4 left-1/5 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.09)_0%,rgba(0,0,0,0)_70%)] blur-3xl"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex w-full max-w-5xl items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium tracking-tight text-[#F5F5F7]/85 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2997FF]" />
          {content.badge}
        </div>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-full border border-white/15 bg-white/[0.06] p-0.5 text-xs backdrop-blur-md"
            role="group"
            aria-label="Language switcher"
          >
            {(["id", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`rounded-full px-2.5 py-1 font-medium uppercase transition-colors ${
                  language === lang
                    ? "bg-[#F5F5F7] text-[#000000]"
                    : "text-[#A1A1A6] hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7]/85 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            {content.skip}
          </button>
        </div>
      </div>

      {/* Centerpiece: Luminous Titanium & Blue SVG Dragon */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88">
          <div className="absolute inset-6 rounded-full border border-white/10" />
          <div className="animate-orb-breathe absolute inset-14 rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.22)_0%,rgba(255,255,255,0.06)_55%,transparent_75%)]" />

          <svg
            viewBox="0 0 420 340"
            className="animate-dragon-float relative h-full w-full overflow-visible drop-shadow-[0_14px_34px_rgba(41,151,255,0.25)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="appleDragonStroke"
                x1="36"
                y1="260"
                x2="375"
                y2="75"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#86868B" />
                <stop offset="48%" stopColor="#2997FF" />
                <stop offset="100%" stopColor="#F5F5F7" />
              </linearGradient>

              <linearGradient
                id="appleDragonAccent"
                x1="100"
                y1="240"
                x2="340"
                y2="90"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#A88BFF" />
                <stop offset="100%" stopColor="#2997FF" />
              </linearGradient>

              <radialGradient id="applePearlGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="45%" stopColor="#2997FF" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#2997FF" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ethereal mist swirl */}
            <path
              d="M72 225c-24 0-38-15-34-34 4-17 21-26 39-22 8-19 30-28 50-20"
              stroke="#2997FF"
              strokeOpacity="0.34"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />
            <path
              d="M275 248c25 4 47-8 52-27 4-15-6-30-22-34"
              stroke="#A88BFF"
              strokeOpacity="0.36"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />

            {/* Floating Spirit Orb */}
            <circle
              cx="340"
              cy="118"
              r="26"
              fill="url(#applePearlGlow)"
              className="animate-orb-breathe"
            />
            <circle
              cx="340"
              cy="118"
              r="7.5"
              fill="#000000"
              stroke="#2997FF"
              strokeWidth="2"
              className="animate-orb-breathe"
            />

            {/* Main serpentine dragon spine & tail */}
            <path
              d="M66 258C42 246 38 214 62 198C92 178 134 214 166 196C198 178 182 126 218 102C246 84 282 94 295 112"
              stroke="url(#appleDragonStroke)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dragon-draw"
            />

            {/* Dragon underbelly parallel contour */}
            <path
              d="M78 264C108 262 128 232 162 216C205 196 206 144 236 122C258 106 280 112 292 124"
              stroke="url(#appleDragonAccent)"
              strokeWidth="2.1"
              strokeLinecap="round"
              className="animate-dragon-draw"
            />

            {/* Dragon Head */}
            <path
              d="M286 105C296 92 318 92 330 100C336 104 334 111 325 113L304 115"
              stroke="#F5F5F7"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dragon-detail"
            />
            <path
              d="M294 123C306 128 320 127 327 121"
              stroke="#F5F5F7"
              strokeWidth="2.3"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />
            <circle cx="306" cy="105" r="2.2" fill="#2997FF" />

            {/* Antlers / Horns */}
            <path
              d="M291 96C282 74 268 62 252 58M276 74C276 62 281 53 288 47"
              stroke="#2997FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />
            <path
              d="M299 94C295 75 289 63 279 54"
              stroke="#A88BFF"
              strokeWidth="1.7"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />

            {/* Whiskers */}
            <path
              d="M324 108C344 102 362 84 374 88C382 90 382 100 373 104"
              stroke="#F5F5F7"
              strokeOpacity="0.85"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />
            <path
              d="M320 124C342 132 358 148 372 142"
              stroke="#2997FF"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />

            {/* Celestial Mane & Wing Wisps */}
            <path
              d="M204 128C184 96 154 88 128 104C148 112 162 122 172 138"
              stroke="#2997FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dragon-detail"
            />
            <path
              d="M190 144C166 124 140 124 120 138C142 144 157 152 168 164"
              stroke="#A88BFF"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dragon-detail"
            />

            {/* Dorsal fin ridges */}
            <path
              d="M236 96L242 84L249 95M212 108L214 95L223 102M186 146L177 137L189 135M142 197L136 184L150 191M96 196L91 183L105 190"
              stroke="#2997FF"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dragon-detail"
            />

            {/* Claws */}
            <path
              d="M236 144C244 158 254 166 266 168M256 167L262 175M264 166L273 169"
              stroke="#F5F5F7"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />
            <path
              d="M144 222C136 238 140 250 151 258M147 254L142 263M152 257L159 262"
              stroke="#F5F5F7"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />

            {/* Tail plume */}
            <path
              d="M66 258C48 268 38 258 42 246C44 240 51 238 56 242"
              stroke="#A88BFF"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-dragon-detail"
            />

            {/* Spirit motes */}
            <circle cx="114" cy="112" r="2.2" fill="#2997FF" opacity="0.7" />
            <circle cx="315" cy="166" r="2" fill="#A88BFF" opacity="0.75" />
            <circle cx="204" cy="238" r="2.4" fill="#F5F5F7" opacity="0.55" />
          </svg>
        </div>

        {/* Apple Keynote Title & Progress */}
        <div className="mt-2 flex w-full max-w-xs flex-col items-center text-center">
          <p className="text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl">
            {content.subtitle}
          </p>
          <p className="mt-2 h-5 text-xs font-medium tracking-tight text-[#A1A1A6] transition-opacity duration-300">
            {content.steps[stepIndex]}
          </p>

          <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2997FF] via-[#A88BFF] to-[#F5F5F7] transition-[width] duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="mt-2.5 font-mono text-[11px] tracking-widest text-[#86868B]">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>

      {/* Bottom Location */}
      <p className="relative z-10 font-mono text-[11px] tracking-wider text-[#6E6E73]">
        JAKARTA · INDONESIA
      </p>
    </div>
  );
}
