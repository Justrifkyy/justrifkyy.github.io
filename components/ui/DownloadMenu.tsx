"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Download } from "lucide-react";
import confetti from "canvas-confetti";
import { BrutalistButton } from "./BrutalistButton";
import type { DownloadDocument } from "@/data/portfolio-data";

interface DownloadMenuProps {
  label: string;
  /** Prompt shown at the top of the panel. */
  prompt: string;
  documents: DownloadDocument[];
  variant?: "primary" | "dark";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  /** Render the panel in the page flow instead of floating over the content. */
  inline?: boolean;
  onSelect?: () => void;
}

export const DownloadMenu: React.FC<DownloadMenuProps> = ({
  label,
  prompt,
  documents,
  variant = "primary",
  size = "md",
  fullWidth = false,
  inline = false,
  onSelect,
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      rootRef.current?.querySelector("button")?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#FFE14D", "#FF5DA2", "#4D7CFF", "#0A0A0A"],
      disableForReducedMotion: true,
    });
    setOpen(false);
    onSelect?.();
  };

  return (
    <div ref={rootRef} className={`relative ${fullWidth ? "w-full" : ""}`}>
      <BrutalistButton
        onClick={() => setOpen((value) => !value)}
        variant={variant}
        size={size}
        className={fullWidth ? "w-full" : ""}
        icon={<Download className="w-5 h-5 stroke-[3]" />}
        ariaExpanded={open}
        ariaControls={panelId}
      >
        {label}
      </BrutalistButton>

      <div
        id={panelId}
        hidden={!open}
        className={`bg-paper text-ink border-4 border-ink shadow-brutal-md p-4 mt-3 ${
          inline ? "" : "absolute top-full right-0 z-30"
        } ${fullWidth ? "w-full" : "w-72"}`}
      >
        <p className="font-mono text-xs font-bold uppercase mb-3">{prompt}</p>
        <div className="flex flex-col gap-4">
          {documents.map((doc) => (
            <div key={doc.name}>
              {documents.length > 1 && (
                <p className="font-display font-black text-lg uppercase leading-none mb-2">
                  {doc.name}
                </p>
              )}
              <div className="grid grid-cols-2 gap-2">
                {doc.files.map((file) => (
                  <a
                    key={file.href}
                    href={file.href}
                    download
                    hrefLang={file.lang}
                    onClick={handleSelect}
                    aria-label={`${doc.name} - ${file.label} (PDF)`}
                    className="flex items-center justify-center border-3 border-ink bg-paper hover:bg-primary focus-visible:bg-primary px-2 py-3 font-mono text-xs font-bold uppercase transition-colors duration-150"
                    data-cursor="link"
                  >
                    {file.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
