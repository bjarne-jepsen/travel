"use client";

import { useEffect, useState } from "react";
import { syncSavedPlaceCache } from "../../lib/saved-cache";

const STORAGE_KEY = "porto-field-notes:saved";

export function getSavedPlaces(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function setSavedPlaces(value: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("porto-saved-change", { detail: value }));
  syncSavedPlaceCache(value);
}

export function SaveButton({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(getSavedPlaces().includes(slug));
    sync();
    window.addEventListener("porto-saved-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("porto-saved-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [slug]);

  const toggle = () => {
    const current = getSavedPlaces();
    const next = saved
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    setSavedPlaces(next);
    setSaved(!saved);
  };

  return (
    <button
      className={`save-button ${saved ? "is-saved" : ""} ${compact ? "compact" : ""}`}
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved places" : "Save this place"}
      onClick={toggle}
    >
      <span aria-hidden="true">{saved ? "◆" : "◇"}</span>
      {!compact && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
