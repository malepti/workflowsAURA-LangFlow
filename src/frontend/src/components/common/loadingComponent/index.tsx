import React from "react";
import { useTranslation } from "react-i18next";
import type { LoadingComponentProps } from "../../../types/components";

export default function LoadingComponent({
  remSize = 20,
}: LoadingComponentProps): JSX.Element {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center select-none py-6 px-4"
    >
      {/* Glow Backdrop */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500/30 via-purple-500/25 to-cyan-400/20 blur-2xl animate-pulse pointer-events-none" />

        {/* Outer Rotating Orbital Ring */}
        <div className="relative w-20 h-20 rounded-full border-2 border-transparent border-t-indigo-500 border-r-purple-500 animate-spin [animation-duration:2.5s] flex items-center justify-center">
          {/* Glowing orbital satellite dot */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />
        </div>

        {/* Middle Reverse Rotating Dashed Ring */}
        <div className="absolute w-14 h-14 rounded-full border-2 border-dashed border-purple-400/50 border-b-cyan-400 animate-spin [animation-duration:4s] [animation-direction:reverse] flex items-center justify-center">
          {/* Inner satellite dot */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
        </div>

        {/* Inner Glowing Aura Core */}
        <div className="absolute w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-pulse">
          <svg
            className="w-5 h-5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="18" cy="5" r="3" fill="currentColor" fillOpacity="0.3" />
            <circle cx="6" cy="12" r="3" fill="currentColor" fillOpacity="0.3" />
            <circle cx="18" cy="19" r="3" fill="currentColor" fillOpacity="0.3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
        </div>
      </div>

      {/* Branded AuraAI Workflows Title & Status */}
      <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
        <div className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-black tracking-wider bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-300 bg-clip-text text-transparent">
            AuraAI
          </span>
          <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 tracking-wider">
            WORKFLOWS
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>{t("loading.loading") || "Initializing Autonomous Pipeline"}</span>
          <span className="inline-flex gap-1 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:300ms]" />
          </span>
        </div>
      </div>
    </div>
  );
}
