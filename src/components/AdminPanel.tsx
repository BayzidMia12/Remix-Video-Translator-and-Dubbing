import React, { useState } from "react";
import { Activity, Cpu, HardDrive, RefreshCw, Trash2 } from "lucide-react";
import {
  clearAllCachedProcessingData,
  getCacheStats,
} from "../services/cacheService";
import { checkServerHealth } from "../services/translationService";
import { formatFileSize } from "../utils/time";

interface AdminPanelProps {
  aiAvailable: boolean;
  totalSegments: number;
  dubbedSegmentsCount: number;
  onRefreshHealth: (available: boolean) => void;
  onResetStudioSettings: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  aiAvailable,
  totalSegments,
  dubbedSegmentsCount,
  onRefreshHealth,
  onResetStudioSettings,
}) => {
  const [checking, setChecking] = useState(false);
  const [cacheStats, setCacheStats] = useState(() => getCacheStats());
  const [message, setMessage] = useState<string | null>(null);

  const handleCheck = async () => {
    setChecking(true);
    setMessage(null);
    const status = await checkServerHealth();
    onRefreshHealth(status.aiAvailable);
    setMessage(
      status.aiAvailable
        ? "AI transcription, translation, and TTS dubbing services are online."
        : "Server reachable; Gemini API key not detected in environment secrets."
    );
    setChecking(false);
  };

  return (
    <div className="space-y-3.5">
      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Activity className="w-4 h-4 text-teal-500" />
            <span>AI Service &amp; Runtime Status</span>
          </div>
          <span
            className={`text-xs font-semibold ${
              aiAvailable
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-amber-600 dark:text-amber-400"
            }`}
          >
            {aiAvailable ? "Connected" : "Browser Fallback"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Subtitle Lines
            </p>
            <p className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              {totalSegments}
            </p>
          </div>
          <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Dubbed Audio Cues
            </p>
            <p className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              {dubbedSegmentsCount} / {totalSegments}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={checking}
          onClick={() => void handleCheck()}
          className="w-full min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${checking ? "animate-spin" : ""}`} />
          <span>{checking ? "Checking..." : "Run Health Check"}</span>
        </button>

        {message && (
          <p className="text-[11px] text-teal-600 dark:text-teal-400">
            {message}
          </p>
        )}
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
          <Cpu className="w-4 h-4 text-teal-500" />
          <span>Active Gemini Pipeline Models</span>
        </div>
        <div className="text-[11px] font-mono-tabular text-slate-600 dark:text-slate-400 space-y-1">
          <p>Speech: gemini-3.5-transcribe</p>
          <p>Translation: gemini-4-hydrogen</p>
          <p>Dubbing TTS: gemini-3.8-flash-lite-tts</p>
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
            <HardDrive className="w-4 h-4 text-teal-500" />
            Local Storage Cache
          </span>
          <span className="font-mono-tabular text-slate-500">
            {formatFileSize(cacheStats.estimatedBytes)}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              clearAllCachedProcessingData();
              setCacheStats(getCacheStats());
              setMessage("Local audio/subtitle cache cleared.");
            }}
            className="min-h-[34px] px-3 py-1 rounded-lg border border-red-300 dark:border-red-900/70 text-xs font-medium text-red-600 dark:text-red-400 inline-flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Cache
          </button>

          <button
            type="button"
            onClick={() => {
              onResetStudioSettings();
              setMessage("Studio preferences reset to defaults.");
            }}
            className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Reset Default Settings
          </button>
        </div>
      </div>
    </div>
  );
};
