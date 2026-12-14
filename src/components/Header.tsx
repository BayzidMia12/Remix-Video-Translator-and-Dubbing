import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";

export type AppSectionNav = "studio" | "recent" | "languages" | "privacy";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface HeaderProps {
  onNavigate: (section: AppSectionNav) => void;
  onTriggerUpload: () => void;
  activeNav: AppSectionNav;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  onTriggerUpload,
  activeNav,
}) => {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setShowInstallHelp((prev) => !prev);
    }
  };

  const navItems: Array<{ id: AppSectionNav; label: string }> = [
    { id: "studio", label: "Studio" },
    { id: "recent", label: "Recent" },
    { id: "languages", label: "Languages" },
    { id: "privacy", label: "Privacy" },
  ];

  return (
    <header className="relative border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate("studio")}
          className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-teal-600 text-white font-bengali font-bold text-base inline-flex items-center justify-center shrink-0"
          >
            ব
          </span>
          <span>Video Bangla Translator</span>
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 dark:hover:text-slate-100 border-b-2 ${
                activeNav === item.id
                  ? "border-teal-500 text-slate-900 dark:text-slate-100"
                  : "border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void handleInstallClick()}
            className="hidden sm:inline-flex min-h-[40px] px-3.5 py-2 rounded-lg border border-teal-700/70 bg-teal-950/30 hover:bg-teal-950/60 text-teal-600 dark:text-teal-300 text-xs sm:text-sm font-semibold items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Install App</span>
          </button>

          <button
            type="button"
            onClick={onTriggerUpload}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 active:scale-[0.99] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            Upload Video
          </button>
        </div>
      </div>

      {showInstallHelp && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-3">
          <span>
            Browser menu থেকে <strong>Add to Home Screen</strong> বা <strong>Install App</strong> নির্বাচন করে অফলাইন স্টুডিও ইনস্টল করুন।
          </span>
          <button
            type="button"
            onClick={() => setShowInstallHelp(false)}
            className="font-semibold text-teal-600 dark:text-teal-400 underline shrink-0"
          >
            Close
          </button>
        </div>
      )}
    </header>
  );
};
