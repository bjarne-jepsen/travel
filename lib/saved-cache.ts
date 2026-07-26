import { placeBySlug } from "../data/places";
import { responsiveImageCandidates } from "./portable-urls";

type SavedPlaceCacheEntry = {
  slug: string;
  assets: string[];
};

function cacheEntry(slug: string): SavedPlaceCacheEntry | null {
  const item = placeBySlug[slug];
  if (!item) return null;
  const imageAssets = item.image
    ? responsiveImageCandidates(item.image).map((candidate) => candidate.src)
    : [];

  return {
    slug,
    assets: [`/places/${slug}/`, `/places/${slug}/index.html`, ...imageAssets],
  };
}

export function syncSavedPlaceCache(slugs: string[]) {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  const entries = slugs.map(cacheEntry).filter((entry): entry is SavedPlaceCacheEntry => Boolean(entry));
  void navigator.serviceWorker.ready.then((registration) => {
    registration.active?.postMessage({ type: "SYNC_SAVED_PLACES", entries });
  }).catch(() => {
    // Saved places still remain in local storage when offline caching is unavailable.
  });
}
