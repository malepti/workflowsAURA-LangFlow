import React from "react";
import { Bot, Sparkles } from "lucide-react";

export function CustomLangflowCounts() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 shadow-2xs">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>workflowsAURA Active</span>
      </div>
      <div className="hidden sm:flex items-center gap-1 text-[11px] font-medium text-muted-foreground px-2 py-0.5">
        <Bot className="w-3.5 h-3.5 text-indigo-500" />
        <span>Multi-Agent Engine</span>
      </div>
    </div>
  );
}

export default CustomLangflowCounts;
