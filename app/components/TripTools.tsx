"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Place } from "../../lib/types";

const BASE_STORAGE_KEY = "porto-field-notes:trip-base";
const BASE_EVENT = "porto-trip-base-change";

function readBase() {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(BASE_STORAGE_KEY) || "";
}

function directionsUrl(item: Place, base: string) {
  if (!base.trim()) return item.directionsUrl;
  const origin = encodeURIComponent(`${base.trim()}, Porto, Portugal`);
  const destination = encodeURIComponent(`${item.name}, ${item.address}, Portugal`);
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=walking`;
}

export function DirectionsLink({
  item,
  className,
  children,
}: {
  item: Place;
  className?: string;
  children?: ReactNode;
}) {
  const [base, setBase] = useState("");

  useEffect(() => {
    const sync = () => setBase(readBase());
    sync();
    window.addEventListener(BASE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(BASE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <a className={className} href={directionsUrl(item, base)} target="_blank" rel="noreferrer">
      {children || (base ? "Walk from my base ↗" : "Directions from here ↗")}
    </a>
  );
}

export function TripBaseSetting() {
  const [base, setBase] = useState("");
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const stored = readBase();
    setBase(stored);
    setDraft(stored);
  }, []);

  const save = (event: FormEvent) => {
    event.preventDefault();
    const next = draft.trim();
    if (next) window.localStorage.setItem(BASE_STORAGE_KEY, next);
    else window.localStorage.removeItem(BASE_STORAGE_KEY);
    setBase(next);
    window.dispatchEvent(new CustomEvent(BASE_EVENT));
  };

  const clear = () => {
    window.localStorage.removeItem(BASE_STORAGE_KEY);
    setBase("");
    setDraft("");
    window.dispatchEvent(new CustomEvent(BASE_EVENT));
  };

  return (
    <section className="trip-base-setting" aria-labelledby="trip-base-title">
      <div>
        <p className="eyebrow">Device-local trip setting</p>
        <h2 id="trip-base-title">Choose where your walks begin.</h2>
        <p>
          Add a hotel or apartment address once. It stays only in this browser and is used to
          paint walking routes in Google Maps. Leave it empty to start from your current location.
        </p>
      </div>
      <form onSubmit={save}>
        <label htmlFor="trip-base">My Porto base</label>
        <input
          id="trip-base"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Hotel name or street address"
          autoComplete="street-address"
        />
        <div>
          <button className="button primary" type="submit">Save on this device</button>
          {base && <button className="button text-button" type="button" onClick={clear}>Clear</button>}
        </div>
        <small aria-live="polite">{base ? `Current base: ${base}` : "No saved base—directions begin from wherever you are."}</small>
      </form>
    </section>
  );
}

export function distanceKm(
  first: { lat: number; lng: number },
  second: { lat: number; lng: number },
) {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const latitude = toRadians(second.lat - first.lat);
  const longitude = toRadians(second.lng - first.lng);
  const a =
    Math.sin(latitude / 2) ** 2 +
    Math.cos(toRadians(first.lat)) *
      Math.cos(toRadians(second.lat)) *
      Math.sin(longitude / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(kilometers: number) {
  if (kilometers < 1) return `${Math.max(50, Math.round((kilometers * 1000) / 50) * 50)} m`;
  return `${kilometers < 10 ? kilometers.toFixed(1) : Math.round(kilometers)} km`;
}
