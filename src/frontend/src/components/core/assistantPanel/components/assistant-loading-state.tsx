import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
} from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { AgenticProgressState } from "@/controllers/API/queries/agentic";
import { GHOST_PRIMARY_BUTTON } from "../helpers/button-styles";

interface AssistantLoadingStateProps {
  progress: AgenticProgressState;
  streamingContent?: string;
  onValidationComplete?: () => void;
}

// Flow-build steps that have no body content (no streaming code, no card).
// For those, the bordered card looks like an "empty" loading box, so we swap
// it for a minimal draw-on animation of the AuraAI assistant glyph.
const FLOW_BUILD_ICON_STEPS = new Set([
  "searching_components",
  "generating_plan",
  "generating_flow",
  "generating_document",
  "orchestrating",
  "building_flow",
  "flow_built",
]);

// SVG `d` of the AuraAI neural sparkle glyph, in a 16x16 viewBox.
const AURA_ASSISTANT_PATH_D =
  "M8 1.5C8 5 4.5 8 1.5 8C4.5 8 8 11 8 14.5C8 11 11.5 8 14.5 8C11.5 8 8 5 8 1.5ZM12.5 1.5C12.5 3 11 4.5 9.5 4.5C11 4.5 12.5 6 12.5 7.5C12.5 6 14 4.5 15.5 4.5C14 4.5 12.5 3 12.5 1.5Z";

// Animation tuning constants.
const FALLBACK_PATH_LENGTH = 45;
// Duration of one full draw-fade cycle.
const DRAW_DURATION_SECONDS = 2.4;
const KEYFRAME_FADE_IN_PERCENT = 8;
const KEYFRAME_FILLED_PERCENT = 65;
const KEYFRAME_HOLD_END_PERCENT = 85;

function AuraDrawingIcon({ size = 24 }: { size?: number }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(FALLBACK_PATH_LENGTH);

  useEffect(() => {
    if (
      pathRef.current &&
      typeof pathRef.current.getTotalLength === "function"
    ) {
      const measured = pathRef.current.getTotalLength();
      if (measured > 0) setLength(measured);
    }
  }, []);

  const animationName = "aura-assistant-fill";

  return (
    <span
      className="inline-flex shrink-0 items-center"
      data-testid="assistant-flow-loading-icon"
      role="status"
      aria-label="Generating flow"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={AURA_ASSISTANT_PATH_D}
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.11111"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-muted-foreground"
        />
        <path
          ref={pathRef}
          d={AURA_ASSISTANT_PATH_D}
          stroke="hsl(var(--accent-assistant-brand))"
          strokeWidth="1.11111"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: length,
            strokeDashoffset: length,
            opacity: 0,
            animation: `${animationName} ${DRAW_DURATION_SECONDS}s ease-out infinite`,
          }}
        />
      </svg>
      <style>{`
        @keyframes ${animationName} {
          0%                                  { stroke-dashoffset: ${length}; opacity: 0; }
          ${KEYFRAME_FADE_IN_PERCENT}%       { opacity: 1; }
          ${KEYFRAME_FILLED_PERCENT}%        { stroke-dashoffset: 0; opacity: 1; }
          ${KEYFRAME_HOLD_END_PERCENT}%      { stroke-dashoffset: 0; opacity: 1; }
          100%                                { stroke-dashoffset: 0; opacity: 0; }
        }
      `}</style>
    </span>
  );
}

function AssistantLoadingStateComponent({
  progress,
  streamingContent,
  onValidationComplete,
}: AssistantLoadingStateProps) {
  const { t } = useTranslation();
  const [codeOpen, setCodeOpen] = useState(true);
  const streamingRef = useRef<HTMLPreElement>(null);

  const isValidated = progress.step === "validated";
  const isReady = isValidated && !!progress.componentCode;
  const finalCode = progress.componentCode;
  const hasStreaming = !!streamingContent && streamingContent.length > 0;
  const showStreamingPreview = !finalCode && hasStreaming;

  // Auto-scroll streaming preview
  useEffect(() => {
    if (streamingRef.current) {
      streamingRef.current.scrollTop = streamingRef.current.scrollHeight;
    }
  }, [streamingContent]);

  // Minimal icon-only mode: flow-build steps with no body content. Swaps the
  // bordered card (which would render essentially empty) for a draw-on Langflow
  // glyph animation. Must come AFTER all hook calls to preserve hook order.
  const isFlowBuildIconMode =
    FLOW_BUILD_ICON_STEPS.has(progress.step) &&
    !hasStreaming &&
    !finalCode &&
    !progress.error;

  if (isFlowBuildIconMode) {
    return (
      <div
        data-testid="assistant-flow-loading-icon-mode"
        className="flex items-center gap-2 text-sm font-medium text-foreground"
      >
        <AuraDrawingIcon size={24} />
        <span>{progress.message || "Working..."}</span>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[600px] py-1">
      {/* Header — status line, flat (no surrounding card). Uses the same
          LangflowDrawingIcon (size 24) as the flow-build minimal mode so the
          loading glyph is visually identical across component generation and
          flow building. */}
      <div className="mb-2 flex items-center gap-2 text-sm font-medium">
        {isReady ? (
          <Check className="h-4 w-4 text-accent-emerald-foreground" />
        ) : (
          <AuraDrawingIcon size={24} />
        )}
        <span
          className={
            isReady ? "text-accent-emerald-foreground" : "text-foreground"
          }
        >
          {isReady
            ? t("assistant.componentReady")
            : progress.message || t("assistant.working")}
        </span>
        {progress.className && (
          <span className="ml-auto font-mono text-[11px] text-muted-foreground/80">
            {progress.className}
          </span>
        )}
      </div>

      {/* Live streaming — the main content while LLM generates */}
      {showStreamingPreview && (
        <pre
          ref={streamingRef}
          className="custom-scroll mb-2 max-h-[300px] overflow-auto rounded-md bg-muted/30 px-3 py-2 text-xs leading-relaxed"
        >
          <code className="whitespace-pre-wrap">{streamingContent}</code>
        </pre>
      )}

      {/* Validation error */}
      {progress.error && (
        <div className="mb-2 w-fit rounded-md bg-destructive/10 px-2.5 py-1.5 text-xs text-destructive">
          {progress.error}
        </div>
      )}

      {/* Retry counter */}
      {progress.attempt > 1 && (
        <div className="mb-2 text-xs text-muted-foreground">
          {t("assistant.attempt", {
            attempt: progress.attempt,
            max: progress.maxAttempts,
          })}
        </div>
      )}

      {/* Final extracted code — replaces streaming preview */}
      {finalCode && (
        <div className="mb-2">
          <button
            type="button"
            onClick={() => setCodeOpen((prev) => !prev)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {codeOpen ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
            <Code2 className="h-3 w-3" />
            <span>{t("assistant.code")}</span>
          </button>
          {codeOpen && (
            <pre className="custom-scroll mt-2 max-h-[180px] overflow-auto rounded-md bg-muted/30 px-3 py-2 text-xs leading-relaxed">
              <code>{finalCode}</code>
            </pre>
          )}
        </div>
      )}

      {/* Continue — same ghost style as the plan card / component result. */}
      {isReady && (
        <button
          type="button"
          data-testid="assistant-continue-button"
          onClick={() => onValidationComplete?.()}
          className={GHOST_PRIMARY_BUTTON}
        >
          <span>{t("assistant.continue")}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export const AssistantLoadingState = memo(AssistantLoadingStateComponent);
export default AssistantLoadingState;
