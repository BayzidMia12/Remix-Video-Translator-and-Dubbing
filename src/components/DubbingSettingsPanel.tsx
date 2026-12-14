import React, { useState } from "react";
import {
  Activity,
  ChevronDown,
  Loader2,
  Sliders,
  Sparkles,
  Users,
  Volume2,
} from "lucide-react";
import type {
  DubAudioMixMode,
  DubVoiceName,
  DubbingSettings,
} from "../types/subtitle";

interface DubbingSettingsPanelProps {
  settings: DubbingSettings;
  totalSegments: number;
  dubbedSegmentsCount: number;
  isGeneratingDubs: boolean;
  onChange: (next: DubbingSettings) => void;
  onGenerateAllDubs: () => void;
}

const VOICE_OPTIONS: Array<{ id: DubVoiceName; label: string }> = [
  { id: "Kore", label: "Kore (Warm Studio)" },
  { id: "Puck", label: "Puck (Expressive)" },
  { id: "Charon", label: "Charon (Deep Narrator)" },
  { id: "Fenrir", label: "Fenrir (Crisp Presenter)" },
  { id: "Zephyr", label: "Zephyr (Soft Explainer)" },
];

export const DubbingSettingsPanel: React.FC<DubbingSettingsPanelProps> = ({
  settings,
  totalSegments,
  dubbedSegmentsCount,
  isGeneratingDubs,
  onChange,
  onGenerateAllDubs,
}) => {
  const [eqOpen, setEqOpen] = useState(false);

  const update = <K extends keyof DubbingSettings>(
    key: K,
    value: DubbingSettings[K]
  ) => {
    onChange({ ...settings, [key]: value });
  };

  const dubProgressPct =
    totalSegments > 0
      ? Math.round((dubbedSegmentsCount / totalSegments) * 100)
      : 0;

  const mixModes: Array<{
    id: DubAudioMixMode;
    title: string;
    desc: string;
  }> = [
    {
      id: "auto_duck",
      title: "স্মার্ট অটো-ডাকিং (ভয়েস শুরু হলে মিউজিক থাকবে)",
      desc: "ডাবিং কথা শুরু হলে অরিজিনাল কথা auto রিমোভড হবে এবং ব্যাকগ্রাউন্ড মিউজিক ও থিমস চলতে থাকবে। আবার যখন ডাবিং কথা শেষ হবে অরিজিনাল মিউজিক ও থিমস সম্পূর্ণ চালু থাকবে।",
    },
    {
      id: "mute_original",
      title: "ইংরেজি সম্পূর্ণ বন্ধ",
      desc: "ডাবিং চালু থাকলে মূল ইংরেজি কথা শোনা যাবে না",
    },
    {
      id: "speech_wipe",
      title:
        "রিয়েল-টাইম ডাবিং স্পিচ ওয়াইপ (মূল কথা রিমোভ, ব্যাকগ্রাউন্ড মিউজিক ও থিমস থাকবে)",
      desc: "বাংলা ডাবিং কথা বলা শুরু করার সাথে সাথে অরিজিনাল ভিডিওর কথাগুলো রিয়েল-টাইমে রিমোভ হবে এবং ব্যাকগ্রাউন্ড সাউন্ড ও মিউজিক থিমসগুলো চলতে থাকবে।",
    },
  ];

  return (
    <div className="space-y-3 font-bengali">
      {/* Master Dubbing Toggle & Generate Button */}
      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => update("enabled", !settings.enabled)}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
              settings.enabled
                ? "border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300"
                : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>ডাবিং ({settings.enabled ? "ON" : "OFF"})</span>
          </button>

          <button
            type="button"
            disabled={isGeneratingDubs || totalSegments === 0}
            onClick={onGenerateAllDubs}
            className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            {isGeneratingDubs ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>
              {isGeneratingDubs
                ? `তৈরি হচ্ছে (${dubProgressPct}%)`
                : `বাংলা ডাবিং তৈরি (${dubbedSegmentsCount}/${totalSegments})`}
            </span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="dub-default-voice"
            className="text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            ডিফল্ট ডাবিং কণ্ঠ
          </label>
          <select
            id="dub-default-voice"
            value={settings.defaultVoice}
            onChange={(e) =>
              update("defaultVoice", e.target.value as DubVoiceName)
            }
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-teal-500"
          >
            {VOICE_OPTIONS.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Audio Mix Mode Cards (matching screenshot) */}
      <div className="space-y-2">
        {mixModes.map((mode) => {
          const active = settings.audioMixMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => update("audioMixMode", mode.id)}
              className={`w-full text-left p-3 rounded-xl border transition-colors space-y-1 ${
                active
                  ? "border-teal-500 bg-teal-50/60 dark:bg-teal-950/30"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {mode.title}
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {mode.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Lip & Time Sync + Multi-Speaker Auto Voice (side-by-side cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => update("lipSyncEnabled", !settings.lipSyncEnabled)}
          className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
            settings.lipSyncEnabled
              ? "border-teal-500 bg-teal-50/70 dark:bg-teal-950/35 text-teal-900 dark:text-teal-100"
              : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
          }`}
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">
              ঠোঁট ও সময়ের তাল মিলানো
            </p>
            <p className="text-[10px] opacity-80 truncate">
              সংলাপের সময় অনুযায়ী স্বাভাবিক গতি
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-bold shrink-0">
            {settings.lipSyncEnabled ? "ON" : "OFF"}
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            update("autoMultiSpeakerVoice", !settings.autoMultiSpeakerVoice)
          }
          className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
            settings.autoMultiSpeakerVoice
              ? "border-teal-500 bg-teal-50/70 dark:bg-teal-950/35 text-teal-900 dark:text-teal-100"
              : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Users className="w-4 h-4 shrink-0 text-teal-500" />
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">
                ভিন্ন বক্তায় স্বয়ংক্রিয় কণ্ঠ
              </p>
              <p className="text-[10px] opacity-80 truncate">
                নারী, পুরুষ, শিশু ও বয়স্ক কণ্ঠ
              </p>
            </div>
          </div>
          <span className="font-mono-tabular text-xs font-bold shrink-0">
            {settings.autoMultiSpeakerVoice ? "ON" : "OFF"}
          </span>
        </button>
      </div>

      {/* বাংলা ডাবিং ভলিউম Slider */}
      <div className="space-y-1.5 px-1">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
            <Volume2 className="w-3.5 h-3.5 text-slate-400" />
            বাংলা ডাবিং ভলিউম
          </span>
          <span className="font-mono-tabular font-semibold text-teal-600 dark:text-teal-400">
            {settings.dubVolumePct}%
          </span>
        </div>
        <input
          type="range"
          aria-label="বাংলা ডাবিং ভলিউম"
          min={0}
          max={200}
          step={5}
          value={settings.dubVolumePct}
          onChange={(e) => update("dubVolumePct", Number(e.target.value))}
          style={{
            background: `linear-gradient(to right, #0D9488 ${
              (settings.dubVolumePct / 200) * 100
            }%, rgba(148,163,184,0.3) ${(settings.dubVolumePct / 200) * 100}%)`,
          }}
          className="studio-range w-full h-1.5 rounded-full"
        />
      </div>

      {/* অডিও ইকুয়ালাইজার ও ভোকাল কন্ট্রোল (স্পিচ ও মিউজিক) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 overflow-hidden">
        <button
          type="button"
          onClick={() => setEqOpen((o) => !o)}
          aria-expanded={eqOpen}
          className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sliders className="w-4 h-4 text-teal-500 shrink-0" />
            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              অডিও ইকুয়ালাইজার ও ভোকাল কন্ট্রোল (স্পিচ ও মিউজিক)
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-teal-600/20 text-teal-600 dark:text-teal-300 text-[10px] font-semibold whitespace-nowrap">
              ১০০% রিয়েল-টাইম
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform ${
                eqOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        {eqOpen && (
          <div className="px-3.5 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <button
              type="button"
              onClick={() => update("eqEnabled", !settings.eqEnabled)}
              className={`w-full min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center justify-between ${
                settings.eqEnabled
                  ? "border-teal-600 bg-teal-950/30 text-teal-300"
                  : "border-slate-700 text-slate-400"
              }`}
            >
              <span>Web Audio রিয়েল-টাইম ইকুয়ালাইজার</span>
              <span className="font-mono-tabular font-bold">
                {settings.eqEnabled ? "ON" : "OFF"}
              </span>
            </button>

            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Bass (120Hz)</span>
                  <span className="font-mono-tabular">{settings.eqBassDb} dB</span>
                </div>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={1}
                  value={settings.eqBassDb}
                  onChange={(e) => update("eqBassDb", Number(e.target.value))}
                  className="studio-range w-full h-1.5 bg-slate-700 rounded-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Vocal Clarity (2.2kHz)</span>
                  <span className="font-mono-tabular">{settings.eqVocalDb} dB</span>
                </div>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={1}
                  value={settings.eqVocalDb}
                  onChange={(e) => update("eqVocalDb", Number(e.target.value))}
                  className="studio-range w-full h-1.5 bg-slate-700 rounded-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Air &amp; Presence (8kHz)</span>
                  <span className="font-mono-tabular">
                    {settings.eqPresenceDb} dB
                  </span>
                </div>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={1}
                  value={settings.eqPresenceDb}
                  onChange={(e) =>
                    update("eqPresenceDb", Number(e.target.value))
                  }
                  className="studio-range w-full h-1.5 bg-slate-700 rounded-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>ডাবিং চলাকালীন ব্যাকগ্রাউন্ড মিউজিক</span>
                  <span className="font-mono-tabular">
                    {settings.eqMusicDuckPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={settings.eqMusicDuckPct}
                  onChange={(e) =>
                    update("eqMusicDuckPct", Number(e.target.value))
                  }
                  className="studio-range w-full h-1.5 bg-slate-700 rounded-full"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
