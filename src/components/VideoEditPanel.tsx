import React from "react";
import { Minus, Plus, RotateCcw, SlidersHorizontal, ZoomIn, ZoomOut } from "lucide-react";
import type {
  DubbingSettings,
  PlayerSettings,
  VideoAspectFitMode,
} from "../types/subtitle";

interface VideoEditPanelProps {
  playerSettings: PlayerSettings;
  dubbingSettings: DubbingSettings;
  playbackRate: number;
  onChangePlayerSettings: (next: PlayerSettings) => void;
  onChangeDubbingSettings: (next: DubbingSettings) => void;
  onChangePlaybackRate: (rate: number) => void;
}

const ASPECT_OPTIONS: Array<{ id: VideoAspectFitMode; label: string }> = [
  { id: "contain", label: "Fit Screen" },
  { id: "cover", label: "Crop Fill" },
  { id: "fill", label: "Stretch" },
];

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export const VideoEditPanel: React.FC<VideoEditPanelProps> = ({
  playerSettings,
  dubbingSettings,
  playbackRate,
  onChangePlayerSettings,
  onChangeDubbingSettings,
  onChangePlaybackRate,
}) => {
  const updateDub = <K extends keyof DubbingSettings>(
    key: K,
    val: DubbingSettings[K]
  ) => {
    onChangeDubbingSettings({ ...dubbingSettings, [key]: val });
  };

  return (
    <div className="space-y-4">
      {/* Black bar padding ("কালো অংশ") */}
      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 font-bengali">
              সাবটাইটেল কালো অংশ (Bottom Letterbox)
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Adds extra dark space below video for clean dual subtitles
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-semibold text-teal-600 dark:text-teal-400">
            {dubbingSettings.bottomBarPaddingPx}px
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              updateDub(
                "bottomBarPaddingPx",
                Math.max(0, dubbingSettings.bottomBarPaddingPx - 8)
              )
            }
            aria-label="Decrease bottom black bar"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <input
            type="range"
            aria-label="Bottom black bar padding"
            min={0}
            max={160}
            step={4}
            value={dubbingSettings.bottomBarPaddingPx}
            onChange={(e) =>
              updateDub("bottomBarPaddingPx", Number(e.target.value))
            }
            className="studio-range flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"
          />
          <button
            type="button"
            onClick={() =>
              updateDub(
                "bottomBarPaddingPx",
                Math.min(160, dubbingSettings.bottomBarPaddingPx + 8)
              )
            }
            aria-label="Increase bottom black bar"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Aspect Fit & Zoom */}
      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Zoom &amp; Aspect Frame
          </p>
          <span className="font-mono-tabular text-xs font-semibold text-teal-600 dark:text-teal-400">
            {playerSettings.zoomScale.toFixed(2)}x
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {ASPECT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() =>
                onChangePlayerSettings({
                  ...playerSettings,
                  aspectFitMode: opt.id,
                })
              }
              className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium ${
                playerSettings.aspectFitMode === opt.id
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm font-semibold"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChangePlayerSettings({
                ...playerSettings,
                zoomScale: Math.max(
                  0.5,
                  Number((playerSettings.zoomScale - 0.1).toFixed(2))
                ),
              })
            }
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs inline-flex items-center gap-1"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.05}
            value={playerSettings.zoomScale}
            onChange={(e) =>
              onChangePlayerSettings({
                ...playerSettings,
                zoomScale: Number(e.target.value),
              })
            }
            className="studio-range flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"
          />
          <button
            type="button"
            onClick={() =>
              onChangePlayerSettings({
                ...playerSettings,
                zoomScale: Math.min(
                  3,
                  Number((playerSettings.zoomScale + 0.1).toFixed(2))
                ),
              })
            }
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs inline-flex items-center gap-1"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Video Color / Filter Adjustments */}
      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <SlidersHorizontal className="w-3.5 h-3.5 text-teal-500" />
            <span>Video Brightness &amp; Contrast</span>
          </div>
          <button
            type="button"
            onClick={() =>
              onChangeDubbingSettings({
                ...dubbingSettings,
                videoBrightnessPct: 100,
                videoContrastPct: 100,
              })
            }
            className="text-[11px] font-medium text-teal-600 dark:text-teal-400 inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>

        <div className="space-y-2 text-xs">
          <div>
            <div className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
              <span>Brightness</span>
              <span className="font-mono-tabular">
                {dubbingSettings.videoBrightnessPct}%
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={150}
              step={5}
              value={dubbingSettings.videoBrightnessPct}
              onChange={(e) =>
                updateDub("videoBrightnessPct", Number(e.target.value))
              }
              className="studio-range w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
              <span>Contrast</span>
              <span className="font-mono-tabular">
                {dubbingSettings.videoContrastPct}%
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={150}
              step={5}
              value={dubbingSettings.videoContrastPct}
              onChange={(e) =>
                updateDub("videoContrastPct", Number(e.target.value))
              }
              className="studio-range w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Playback Speed */}
      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Playback Speed
          </span>
          <span className="font-mono-tabular font-semibold text-teal-600 dark:text-teal-400">
            {playbackRate}x
          </span>
        </div>
        <div className="grid grid-cols-6 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {SPEED_OPTIONS.map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => onChangePlaybackRate(rate)}
              className={`min-h-[34px] rounded-lg text-xs font-mono-tabular font-medium ${
                playbackRate === rate
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm font-bold"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
