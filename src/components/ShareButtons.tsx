"use client";

// ============================================================
// Sabbath Study Companion — ShareButtons Component
//
// Provides sharing actions for the current AI result:
//   - Copy to clipboard
//   - Share via Email
//   - Share via Telegram
//   - Export to Obsidian Markdown
// ============================================================

import React, { useState } from "react";
import type { SharePayload } from "@/types";
import {
  copyToClipboard,
  shareViaEmail,
  shareViaTelegram,
  exportToObsidian,
} from "@/lib/share";

interface ShareButtonsProps {
  payload: SharePayload;
}

type ShareTarget = "clipboard" | "email" | "telegram" | "obsidian";

export default function ShareButtons({ payload }: ShareButtonsProps) {
  const [copiedState, setCopiedState] = useState<ShareTarget | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);

  async function handleShare(target: ShareTarget) {
    setShareError(null);

    try {
      switch (target) {
        case "clipboard":
          await copyToClipboard(payload);
          setCopiedState("clipboard");
          setTimeout(() => setCopiedState(null), 2000);
          break;
        case "email":
          shareViaEmail(payload);
          break;
        case "telegram":
          shareViaTelegram(payload);
          break;
        case "obsidian":
          exportToObsidian(payload);
          setCopiedState("obsidian");
          setTimeout(() => setCopiedState(null), 2000);
          break;
      }
    } catch (error: unknown) {
      setShareError(
        error instanceof Error
          ? error.message
          : "The selected share option was unavailable."
      );
    }
  }

  const buttons: {
    target: ShareTarget;
    label: string;
    activeLabel: string;
    icon: string;
    className: string;
  }[] = [
    {
      target: "clipboard",
      label: "Copy",
      activeLabel: "Copied!",
      icon: "📋",
      className:
        "bg-slate-700 hover:bg-slate-600 text-slate-200",
    },
    {
      target: "email",
      label: "Email",
      activeLabel: "Opening…",
      icon: "✉️",
      className:
        "bg-slate-700 hover:bg-slate-600 text-slate-200",
    },
    {
      target: "telegram",
      label: "Telegram",
      activeLabel: "Opening…",
      icon: "✈️",
      className:
        "bg-blue-800/60 hover:bg-blue-700/60 text-blue-200",
    },
    {
      target: "obsidian",
      label: "Obsidian",
      activeLabel: "Saved!",
      icon: "🔮",
      className:
        "bg-purple-900/60 hover:bg-purple-800/60 text-purple-200",
    },
  ];

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Share or Export
      </p>
      <div className="flex flex-wrap gap-2">
        {buttons.map(({ target, label, activeLabel, icon, className }) => (
          <button
            key={target}
            onClick={() => handleShare(target)}
            type="button"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${className}`}
          >
            <span>{icon}</span>
            {copiedState === target ? activeLabel : label}
          </button>
        ))}
      </div>
      {shareError && (
        <p className="mt-3 text-xs text-red-300">{shareError}</p>
      )}
    </div>
  );
}
