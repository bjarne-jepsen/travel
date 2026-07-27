"use client";

import { useEffect, useMemo, useState } from "react";
import { guides } from "../../data/guides";
import { neighborhoods } from "../../data/neighborhoods";
import { featuredPlaces, placeBySlug, places } from "../../data/places";
import type { Budget, Place, PlaceCategory } from "../../lib/types";
import { getSavedPlaces, SaveButton } from "./SaveButton";
import { assetUrl, internalUrl, responsiveSrcSet } from "../../lib/portable-urls";
import { DirectionsLink, distanceKm, formatDistance, TripBaseSetting } from "./TripTools";

type View = "discover" | "explore" | "neighborhoods" | "guides" | "saved" | "essentials";
type Layout = "list" | "map";
type SortMode = "editorial" | "nearby";

const categoryFilters: Array<PlaceCategory | "All"> = [
  "All",
  "Landmark",
  "Food",
  "Bars",
  "Culture",
  "View",
  "Nature",
  "Shopping",
  "Nightlife",
  "Experience",
  "Day trip",
];

const tagFilters = [
  ["hidden-gem", "Hidden gems"],
  ["free", "Free"],
  ["rainy-day", "Rainy day"],
  ["accessible", "Accessible"],
  ["family", "Family"],
  ["romantic", "Romantic"],
  ["solo", "Solo"],
  ["reservations", "Book ahead"],
] as const;

const viewLabels: Record<View, string> = {
  discover: "Discover",
  explore: "Explore",
  neighborhoods: "Areas",
  guides: "Guides",
  saved: "Saved",
  essentials: "Essentials",
};

function PlaceCard({
  item,
  index = 0,
  distance,
}: {
  item: Place;
  index?: number;
  distance?: number;
}) {
  return (
    <article className="place-card" style={{ "--card-index": index } as React.CSSProperties}>
      {item.image ? (
        <a className={item.imageEditorial ? "place-card-image is-editorial" : "place-card-image"} href={internalUrl(`/places/${item.slug}`)} tabIndex={-1}>
          <img
            src={assetUrl(item.image)}
            srcSet={responsiveSrcSet(item.image)}
            sizes="(max-width: 800px) calc(100vw - 24px), (max-width: 1200px) 50vw, 33vw"
            alt={item.imageAlt || ""}
            loading="lazy"
          />
          <span className="image-index">{String(index + 1).padStart(2, "0")}</span>
        </a>
      ) : (
        <a className={`place-card-block tone-${index % 4}`} href={internalUrl(`/places/${item.slug}`)} tabIndex={-1}>
          <span>{item.category}</span>
          <strong>{item.neighborhood}</strong>
          <i aria-hidden="true" />
        </a>
      )}
      <div className="place-card-body">
        <div className="place-card-meta">
          <span>{item.category}</span>
          <span>{item.duration}</span>
          <span>{item.price}</span>
          {item.rating && (
            <span className="field-rating" title="Subjective Porto Field Notes rating">
              {item.rating.toFixed(1)} / 5*
            </span>
          )}
          {distance !== undefined && (
            <span className="distance-label" title="Approximate straight-line distance">
              ≈ {formatDistance(distance)}
            </span>
          )}
        </div>
        <div className="place-card-title">
          <h3>
            <a href={internalUrl(`/places/${item.slug}`)}>{item.name}</a>
          </h3>
          <SaveButton slug={item.slug} compact />
        </div>
        <p>{item.summary}</p>
        <div className="place-card-footer">
          <span>{item.neighborhood}</span>
          <a href={internalUrl(`/places/${item.slug}`)} aria-label={`Read the field note for ${item.name}`}>
            Field note <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function OrientationMap({
  items,
  selected,
  onSelect,
}: {
  items: Place[];
  selected: string | null;
  onSelect: (slug: string) => void;
}) {
  const core = items.filter((item) => item.coordinates.lng < -8.56 && item.coordinates.lng > -8.72);
  const outliers = items.filter((item) => !core.includes(item));
  const areaNames = new Map<Place["areaId"], string>(
    neighborhoods.map((item) => [item.slug, item.name]),
  );
  const clusters = Array.from(
    core.reduce((map, item) => {
      const current = map.get(item.areaId) || [];
      current.push(item);
      map.set(item.areaId, current);
      return map;
    }, new Map<Place["areaId"], Place[]>()),
  ).map(([id, clusterItems]) => ({
    id,
    name: areaNames.get(id) || id,
    items: clusterItems,
    lat:
      clusterItems.reduce((sum, item) => sum + item.coordinates.lat, 0) /
      clusterItems.length,
    lng:
      clusterItems.reduce((sum, item) => sum + item.coordinates.lng, 0) /
      clusterItems.length,
  }));
  const selectedCluster = clusters.find((cluster) => cluster.id === selected);
  const minLng = -8.71;
  const maxLng = -8.57;
  const minLat = 41.125;
  const maxLat = 41.195;

  return (
    <>
      <div className="orientation-map" aria-label="Approximate orientation map of Porto places">
        <div className="map-caption">
          <span>Atlantic</span>
          <span>Approximate orientation · select a marker</span>
          <span>Campanhã</span>
        </div>
        <div className="river river-one" />
        <div className="river river-two" />
        <div className="map-label label-foz">FOZ</div>
        <div className="map-label label-center">PORTO</div>
        <div className="map-label label-gaia">GAIA</div>
        <div className="map-cluster-list" aria-label="Map areas">
          {clusters.map((cluster) => (
            <button
              type="button"
              className={selected === cluster.id ? "is-selected" : ""}
              onClick={() => onSelect(cluster.id)}
              aria-pressed={selected === cluster.id}
              key={cluster.id}
            >
              <strong>{cluster.name}</strong>
              <span>{cluster.items.length}</span>
            </button>
          ))}
        </div>
        {clusters.map((cluster) => (
          <span
            className={`map-marker ${selected === cluster.id ? "is-selected" : ""}`}
            style={{
              left: `${((cluster.lng - minLng) / (maxLng - minLng)) * 86 + 7}%`,
              top: `${(1 - (cluster.lat - minLat) / (maxLat - minLat)) * 72 + 12}%`,
            }}
            aria-hidden="true"
            key={cluster.id}
          >
            <span>{cluster.items.length}</span>
          </span>
        ))}
        {selectedCluster && (
          <div className="map-preview" aria-live="polite">
            <small>{selectedCluster.items.length} field notes</small>
            <strong>{selectedCluster.name}</strong>
            <div className="map-preview-links">
              {selectedCluster.items.slice(0, 5).map((item) => (
                <a href={internalUrl(`/places/${item.slug}`)} key={item.slug}>
                  {item.name} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      {outliers.length > 0 && (
        <aside className="map-outliers" aria-label="Places beyond the Porto map">
          <div>
            <small>Beyond Porto</small>
            <strong>{outliers.length} {outliers.length === 1 ? "field note" : "field notes"} outside this map</strong>
          </div>
          <div>
            {outliers.map((item) => (
              <a href={internalUrl(`/places/${item.slug}`)} key={item.slug}>
                {item.name} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </aside>
      )}
    </>
  );
}

function DiscoverView({ openView }: { openView: (view: View) => void }) {
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-image">
          <img
            src={assetUrl("/images/porto-ribeira.webp")}
            srcSet={responsiveSrcSet("/images/porto-ribeira.webp")}
            sizes="(max-width: 800px) 100vw, 65vw"
            alt="Porto’s Ribeira and Dom Luís I Bridge in warm evening light"
            fetchPriority="high"
          />
          <div className="hero-stamp" aria-hidden="true">
            <span>41°09′N</span>
            <strong>PORTO</strong>
            <span>FIELD NOTES / 01</span>
          </div>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">An independent city companion</p>
          <h1>
            Porto,
            <br />
            <em>well found.</em>
          </h1>
          <p className="hero-intro">
            {places.length} places, {neighborhoods.length} neighborhoods and {guides.length} routes—edited for the hours between the
            landmarks.
          </p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => openView("explore")}>
              Explore the city <span aria-hidden="true">→</span>
            </button>
            <button className="button text-button" onClick={() => openView("guides")}>
              Pick an itinerary
            </button>
          </div>
          <div className="hero-note">
            <span aria-hidden="true">↘</span>
            <p>
              Built for steep streets, sudden rain
              <br />
              and one very good last glass.
            </p>
          </div>
        </div>
      </section>

      <section className="dispatch-strip" aria-label="Porto trip guidance">
        <span>NOW / SUMMER</span>
        <p>Start early · carry water · save the Atlantic edge for late light</p>
        <a href="https://www.ipma.pt/en/otempo/prev.localidade.hora/index.jsp#Porto&Porto" target="_blank" rel="noreferrer">
          Check official forecast ↗
        </a>
      </section>

      <section className="editorial-section featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The short list</p>
            <h2>Six ways into the city</h2>
          </div>
          <p>
            Not a ranking. A rhythm: stone, tile, appetite, art, garden, ocean.
          </p>
        </div>
        <div className="featured-grid">
          {featuredPlaces.slice(0, 6).map((item, index) => (
            <PlaceCard item={item} index={index} key={item.slug} />
          ))}
        </div>
        <button className="button outline" onClick={() => openView("explore")}>
          Browse all {places.length} field notes <span aria-hidden="true">→</span>
        </button>
      </section>

      <section className="split-story">
        <div className="split-image">
          <img
            src={assetUrl("/images/sao-bento-tiles.webp")}
            srcSet={responsiveSrcSet("/images/sao-bento-tiles.webp")}
            sizes="(max-width: 800px) 100vw, 55vw"
            alt="Azulejo mural inside São Bento Station"
            loading="lazy"
          />
          <span>Blue is not decoration. It is narrative.</span>
        </div>
        <div className="split-copy">
          <p className="eyebrow">Look closer / 02</p>
          <h2>The city is written on its surfaces.</h2>
          <p className="lede">
            Porto rewards attention at arm’s length: hand-painted histories, oxidized iron,
            granite worn smooth, shop signs kept long after fashion moved on.
          </p>
          <button className="inline-link" onClick={() => openView("guides")}>
            Follow the architecture & azulejos route <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>

      <section className="editorial-section neighborhood-preview">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Choose your Porto</p>
            <h2>Eight different speeds</h2>
          </div>
          <button className="inline-link" onClick={() => openView("neighborhoods")}>
            Read all area notes ↗
          </button>
        </div>
        <div className="area-ribbons">
          {neighborhoods.slice(0, 4).map((area, index) => (
            <button key={area.slug} onClick={() => openView("neighborhoods")}>
              <span>0{index + 1}</span>
              <strong>{area.name}</strong>
              <p>{area.kicker}</p>
              <i style={{ background: area.accent }} />
            </button>
          ))}
        </div>
      </section>

      <section className="closing-prompt">
        <p className="eyebrow">One good decision</p>
        <h2>Save less. See it better.</h2>
        <p>Build a pocket-sized plan that stays on this device—no account, no tracking.</p>
        <button className="button cream" onClick={() => openView("saved")}>
          Open my saved places <span aria-hidden="true">◆</span>
        </button>
      </section>
    </main>
  );
}

function ExploreView() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categoryFilters)[number]>("All");
  const [tag, setTag] = useState("");
  const [budget, setBudget] = useState<Budget | "All">("All");
  const [area, setArea] = useState("All");
  const [neighborhood, setNeighborhood] = useState("All");
  const [layout, setLayout] = useState<Layout>("list");
  const [selected, setSelected] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("editorial");
  const [locationStatus, setLocationStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const results = useMemo(() => {
    const needle = query.toLowerCase().trim();
    const filtered = places.filter((item) => {
      const matchesQuery =
        !needle ||
        [item.name, item.summary, item.neighborhood, item.category, ...item.tags]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      const matchesCategory = category === "All" || item.category === category;
      const matchesTag = !tag || item.tags.includes(tag);
      const matchesBudget = budget === "All" || item.price === budget;
      const matchesArea = area === "All" || item.areaId === area;
      const matchesNeighborhood = neighborhood === "All" || item.neighborhood === neighborhood;
      return matchesQuery && matchesCategory && matchesTag && matchesBudget && matchesArea && matchesNeighborhood;
    });
    if (sortMode === "nearby" && userLocation) {
      return [...filtered].sort(
        (first, second) =>
          distanceKm(userLocation, first.coordinates) - distanceKm(userLocation, second.coordinates),
      );
    }
    return filtered;
  }, [query, category, tag, budget, area, neighborhood, sortMode, userLocation]);

  const sortNearby = () => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }
    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
        setSortMode("nearby");
        setLocationStatus("ready");
      },
      () => setLocationStatus("error"),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };

  const reset = () => {
    setQuery("");
    setCategory("All");
    setTag("");
    setBudget("All");
    setArea("All");
    setNeighborhood("All");
    setSortMode("editorial");
  };

  const areas = [
    ...neighborhoods.map((item) => ({ id: item.slug, name: item.name })),
    { id: "day-trips", name: "Day trips" },
  ];
  const neighborhoodOptions = Array.from(
    new Set(
      places
        .filter((item) => area === "All" || item.areaId === area)
        .map((item) => item.neighborhood),
    ),
  ).sort();
  const updateArea = (nextArea: string) => {
    setArea(nextArea);
    if (
      neighborhood !== "All" &&
      nextArea !== "All" &&
      !places.some((item) => item.areaId === nextArea && item.neighborhood === neighborhood)
    ) {
      setNeighborhood("All");
    }
  };
  const hasActiveFilters = Boolean(
    query || category !== "All" || tag || budget !== "All" || area !== "All" || neighborhood !== "All",
  );
  const activeArea = areas.find((item) => item.id === area)?.name;
  const activeTag = tagFilters.find(([value]) => value === tag)?.[1];

  return (
    <main id="main-content" className="view-shell explore-view">
      <header className="view-header">
        <div>
          <p className="eyebrow">{places.length} verified field notes</p>
          <h1>Find your next hour.</h1>
        </div>
        <p>Search by appetite, weather, energy or where your feet already are.</p>
      </header>

      <section className="filter-panel" aria-label="Explore filters">
        <label className="search-field">
          <span>Search Porto</span>
          <input
            type="search"
            placeholder="Try “sunset”, “coffee” or “rain”…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <i aria-hidden="true">⌕</i>
        </label>
        <div className="chip-row" aria-label="Category">
          {categoryFilters.map((item) => (
            <button
              type="button"
              aria-pressed={category === item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="filter-selects">
          <label>
            <span>Area</span>
            <select value={area} onChange={(event) => updateArea(event.target.value)}>
              <option>All</option>
              {areas.map((item) => (
                <option value={item.id} key={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Neighborhood</span>
            <select value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)}>
              <option>All</option>
              {neighborhoodOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Budget</span>
            <select value={budget} onChange={(event) => setBudget(event.target.value as Budget | "All")}>
              <option>All</option>
              <option>Free</option>
              <option>€</option>
              <option>€€</option>
              <option>€€€</option>
              <option>€€€€</option>
            </select>
          </label>
          <div className="tag-select">
            <span>Useful now</span>
            <div>
              {tagFilters.map(([value, label]) => (
                <button
                  type="button"
                  className={tag === value ? "active" : ""}
                  aria-pressed={tag === value}
                  onClick={() => setTag(tag === value ? "" : value)}
                  key={value}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {hasActiveFilters && (
        <section className="active-filter-bar" aria-label="Active filters">
          <div>
            <span>Active</span>
            {query && <button type="button" onClick={() => setQuery("")}>Search: {query} ×</button>}
            {category !== "All" && <button type="button" onClick={() => setCategory("All")}>{category} ×</button>}
            {area !== "All" && <button type="button" onClick={() => setArea("All")}>{activeArea || area} ×</button>}
            {neighborhood !== "All" && <button type="button" onClick={() => setNeighborhood("All")}>{neighborhood} ×</button>}
            {budget !== "All" && <button type="button" onClick={() => setBudget("All")}>{budget} ×</button>}
            {tag && <button type="button" onClick={() => setTag("")}>{activeTag || tag} ×</button>}
          </div>
          <button type="button" className="reset-filter-button" onClick={reset}>Reset all</button>
        </section>
      )}

      <div className="result-toolbar">
        <p>
          <strong>{results.length}</strong> places found
        </p>
        <div className="result-actions">
          <div className="proximity-sort">
            <button
              type="button"
              className={sortMode === "nearby" ? "active" : ""}
              onClick={sortNearby}
              disabled={locationStatus === "loading"}
              aria-pressed={sortMode === "nearby"}
            >
              {locationStatus === "loading" ? "Finding you…" : "Sort near me"}
            </button>
            {sortMode === "nearby" && (
              <button type="button" onClick={() => setSortMode("editorial")}>Editorial order</button>
            )}
          </div>
          <div className="layout-toggle" aria-label="Result layout">
          <button className={layout === "list" ? "active" : ""} onClick={() => setLayout("list")} aria-pressed={layout === "list"}>
            List
          </button>
          <button className={layout === "map" ? "active" : ""} onClick={() => setLayout("map")} aria-pressed={layout === "map"}>
            Map
          </button>
          </div>
        </div>
      </div>

      {locationStatus === "error" && (
        <p className="location-note" role="status">
          Location was unavailable. You can enable location access and try again; this guide does not store it.
        </p>
      )}

      {sortMode === "nearby" && locationStatus === "ready" && (
        <p className="location-note" role="status">
          Sorted by approximate straight-line distance—not walking time. Your location stays in this browser session;
          open directions for an actual walking route.
        </p>
      )}

      {results.length === 0 ? (
        <section className="empty-state">
          <span aria-hidden="true">∅</span>
          <h2>No field notes match that mix.</h2>
          <p>Remove a filter or search for a broader mood.</p>
          <button className="button primary" onClick={reset}>Reset filters</button>
        </section>
      ) : layout === "map" ? (
        <OrientationMap items={results} selected={selected} onSelect={setSelected} />
      ) : (
        <section className="results-grid">
          {results.map((item, index) => (
            <PlaceCard
              item={item}
              index={index}
              distance={userLocation ? distanceKm(userLocation, item.coordinates) : undefined}
              key={item.slug}
            />
          ))}
        </section>
      )}
    </main>
  );
}

function NeighborhoodsView() {
  const [active, setActive] = useState(neighborhoods[0].slug);
  const area = neighborhoods.find((item) => item.slug === active) || neighborhoods[0];
  const related = places.filter((item) => item.areaId === area.slug).slice(0, 4);

  return (
    <main id="main-content" className="view-shell">
      <header className="view-header area-header">
        <div>
          <p className="eyebrow">Neighborhood field guide</p>
          <h1>Porto changes every ten minutes.</h1>
        </div>
        <p>Choose an area by the day you want—not just the bed you booked.</p>
      </header>
      <div className="area-layout">
        <nav className="area-index" aria-label="Neighborhoods">
          {neighborhoods.map((item, index) => (
            <button
              key={item.slug}
              className={active === item.slug ? "active" : ""}
              onClick={() => setActive(item.slug)}
              aria-pressed={active === item.slug}
            >
              <span>0{index + 1}</span>
              <strong>{item.name}</strong>
            </button>
          ))}
        </nav>
        <article className="area-detail" style={{ "--area-accent": area.accent } as React.CSSProperties}>
          <figure className="area-title-block" key={area.slug}>
            <img
              src={assetUrl(area.image)}
              srcSet={responsiveSrcSet(area.image)}
              sizes="(max-width: 800px) 100vw, 72vw"
              alt={area.imageAlt || ""}
              loading="eager"
            />
            <div className="area-title-copy">
              <p>{area.kicker}</p>
              <h2>{area.name}</h2>
              <p className="area-character">{area.character}</p>
            </div>
            <figcaption className="area-image-credit">
              Photo: <a href={area.imageCreditUrl} target="_blank" rel="noreferrer">{area.imageCredit}</a>
              {" · "}
              <a href={area.imageLicenseUrl} target="_blank" rel="noreferrer">{area.imageLicense}</a>
            </figcaption>
          </figure>
          <dl className="area-facts">
            <div><dt>Best for</dt><dd>{area.idealFor}</dd></div>
            <div><dt>On foot</dt><dd>{area.walking}</dd></div>
            <div><dt>Getting there</dt><dd>{area.transport}</dd></div>
            <div><dt>Best time</dt><dd>{area.bestTime}</dd></div>
          </dl>
          {related.length > 0 && (
            <div className="area-related">
              <h3>Start here</h3>
              <div>
                {related.map((item) => (
                  <a href={internalUrl(`/places/${item.slug}`)} key={item.slug}>
                    <span>{item.category}</span>
                    <strong>{item.name}</strong>
                    <i aria-hidden="true">↗</i>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}

function GuidesView() {
  const [open, setOpen] = useState(guides[0].slug);
  return (
    <main id="main-content" className="view-shell">
      <header className="view-header">
        <div>
          <p className="eyebrow">{guides.length} geographically sensible routes</p>
          <h1>Plans with breathing room.</h1>
        </div>
        <p>Each route protects you from Porto’s oldest trick: turning one short line on a map into a serious hill.</p>
      </header>
      <section className="guide-list">
        {guides.map((guide, index) => {
          const expanded = open === guide.slug;
          return (
            <article className={expanded ? "expanded" : ""} key={guide.slug}>
              <button
                type="button"
                onClick={() => setOpen(expanded ? "" : guide.slug)}
                aria-expanded={expanded}
              >
                <span className="guide-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="guide-title">
                  <small>{guide.eyebrow} · {guide.duration}</small>
                  <strong>{guide.title}</strong>
                </span>
                <span className="guide-symbol" aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
              {expanded && (
                <div className="guide-content">
                  <p>{guide.summary}</p>
                  <ol>
                    {guide.placeSlugs.map((slug, placeIndex) => {
                      const item = placeBySlug[slug];
                      return (
                        <li key={slug}>
                          <span>{placeIndex + 1}</span>
                          <div>
                            <small>{item.neighborhood}</small>
                            <a href={internalUrl(`/places/${slug}`)}>{item.name} ↗</a>
                          </div>
                          <SaveButton slug={slug} compact />
                        </li>
                      );
                    })}
                  </ol>
                  <aside><strong>Route note</strong>{guide.note}</aside>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}

function SavedView() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setSaved(getSavedPlaces());
    sync();
    window.addEventListener("porto-saved-change", sync);
    return () => window.removeEventListener("porto-saved-change", sync);
  }, []);
  const items = saved.map((slug) => placeBySlug[slug]).filter(Boolean);

  return (
    <main id="main-content" className="view-shell saved-view">
      <header className="view-header">
        <div>
          <p className="eyebrow">Stored only on this device</p>
          <h1>Your Porto, in your pocket.</h1>
        </div>
        <p>Saved places work without an account. Keep this list small enough to leave room for a wrong turn.</p>
      </header>
      {items.length === 0 ? (
        <section className="empty-state saved-empty">
          <span aria-hidden="true">◇</span>
          <h2>No places saved yet.</h2>
          <p>Use the diamond on any field note to keep it here.</p>
        </section>
      ) : (
        <>
          <section className="trip-strip">
            <div><strong>{items.length}</strong><span>saved places</span></div>
            <p>{items.length <= 5 ? "A calm day’s shape." : "This is more than one comfortable day—split it by neighborhood."}</p>
          </section>
          <section className="day-plan">
            {items.map((item, index) => (
              <article key={item.slug}>
                <span className="saved-order">Saved {String(index + 1).padStart(2, "0")}</span>
                <div className="plan-line"><i /><span /></div>
                <div className="plan-card">
                  <small>{item.neighborhood} · {item.duration}</small>
                  <h2><a href={internalUrl(`/places/${item.slug}`)}>{item.name}</a></h2>
                  <p>{item.summary}</p>
                  <div>
                    <DirectionsLink item={item} />
                    <SaveButton slug={item.slug} compact />
                  </div>
                </div>
              </article>
            ))}
          </section>
          <p className="saved-disclaimer">
            Places remain in the order you saved them. Use the area label to group a day, then verify opening details before setting out.
          </p>
        </>
      )}
    </main>
  );
}

function EssentialsView() {
  const essentials = [
    {
      title: "Arriving from the airport",
      text: "Metro Line E is the usual rail connection; STCP also lists daytime routes 601/602 and overnight route 3M. Check live service before travel.",
      link: "https://stcp.pt/en/airport-connection",
      source: "STCP airport connections",
    },
    {
      title: "Andante tickets",
      text: "One card per traveler. Validate at the start and again whenever you change line or transport—even within the ticket’s validity window.",
      link: "https://andante.pt/en/purchase/blue-andante/",
      source: "Andante official guidance",
    },
    {
      title: "Hills & surfaces",
      text: "The historic center is genuinely steep. Granite, calçada and metal covers become slick in rain; choose grippy shoes and plan downhill-biased days.",
      link: "https://smarttourism.cm-porto.pt/accessibility/",
      source: "Porto municipal accessibility",
    },
    {
      title: "Accessibility",
      text: "Accessible routes vary block by block. Metro and modern venues are the strongest anchors; ask historic attractions for their current step-free route before booking.",
      link: "https://visitporto.travel/storage/01HRWD2GGEDZY75FC3ZZW3TAYR.pdf",
      source: "Accessible Porto guide",
    },
    {
      title: "Weather & coast",
      text: "Atlantic weather changes quickly. Carry a light rain layer outside summer and never enter the Felgueiras breakwater when waves wash over it.",
      link: "https://www.ipma.pt/en/otempo/prev.localidade.hora/index.jsp#Porto&Porto",
      source: "IPMA official forecast",
    },
    {
      title: "Payments & tipping",
      text: "Cards are common, but small cash remains useful. Service is included; rounding up or leaving roughly 5–10% for notably good table service is discretionary.",
      link: "https://www.visitportugal.com/en/content/about-portugal",
      source: "Visit Portugal practical information",
    },
    {
      title: "Hours & reservations",
      text: "Many independent businesses close one day a week, and kitchens may pause between lunch and dinner. Book high-demand sights and destination dining directly.",
      link: "https://visitporto.travel/en-GB/",
      source: "Visit Porto",
    },
    {
      title: "Safety without alarm",
      text: "Use normal city awareness in crowded trams, viewpoints and nightlife streets. Keep valuables secured, avoid poorly lit steep shortcuts when tired, and use official transport.",
      link: "https://visitporto.travel/en-GB/tourist-manifest",
      source: "Visit Porto Tourist’s Manifest",
    },
    {
      title: "Emergency help",
      text: "Call 112 for police, fire or ambulance throughout the EU. Porto’s Tourism Police support point is listed by the city at Praça Pedro Nunes 16.",
      link: "https://eportugal.gov.pt/en/guias/cuidador-informal/112-emergency-number",
      source: "ePortugal / Visit Porto",
    },
    {
      title: "Language & etiquette",
      text: "Olá, por favor and obrigado/obrigada travel well. Keep noise down in residential lanes at night and never remove historic tiles.",
      link: "https://visitporto.travel/en-GB/tourist-manifest",
      source: "Visit Porto Tourist’s Manifest",
    },
  ];

  return (
    <main id="main-content" className="view-shell essentials-view">
      <header className="view-header">
        <div>
          <p className="eyebrow">Practical Porto</p>
          <h1>The part worth screenshotting.</h1>
        </div>
        <p>Short, sourced guidance for the moments when signal, energy or patience is low.</p>
      </header>
      <TripBaseSetting />
      <section className="essentials-grid">
        {essentials.map((item, index) => (
          <article key={item.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <a href={item.link} target="_blank" rel="noreferrer">{item.source} ↗</a>
          </article>
        ))}
      </section>
      <aside className="verification-note">
        <strong>Before you set out</strong>
        <p>Opening hours, fares, access routes and sea conditions change. Every field note links to an official source and carries a verification date.</p>
      </aside>
    </main>
  );
}

export function PortoGuide() {
  const [view, setView] = useState<View>("discover");
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as View;
    if (viewLabels[hash]) queueMicrotask(() => setView(hash));
    const sync = () => setSavedCount(getSavedPlaces().length);
    sync();
    window.addEventListener("porto-saved-change", sync);
    const onHash = () => {
      const next = window.location.hash.replace("#", "") as View;
      if (viewLabels[next]) setView(next);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("porto-saved-change", sync);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const openView = (next: View) => {
    setView(next);
    const base = `${window.location.pathname}${window.location.search}`;
    window.history.pushState(null, "", next === "discover" ? base : `${base}#${next}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <button className="wordmark" onClick={() => openView("discover")} aria-label="Porto Field Notes home">
          <span>PORTO</span>
          <small>Field notes</small>
        </button>
        <nav className="desktop-nav" aria-label="Primary">
          {(["discover", "explore", "neighborhoods", "guides", "essentials"] as View[]).map((item) => (
            <button key={item} onClick={() => openView(item)} className={view === item ? "active" : ""} aria-current={view === item ? "page" : undefined}>
              {viewLabels[item]}
            </button>
          ))}
        </nav>
        <button className="saved-nav" onClick={() => openView("saved")}>
          <span aria-hidden="true">◇</span> Saved <b>{savedCount}</b>
        </button>
      </header>

      {view === "discover" && <DiscoverView openView={openView} />}
      {view === "explore" && <ExploreView />}
      {view === "neighborhoods" && <NeighborhoodsView />}
      {view === "guides" && <GuidesView />}
      {view === "saved" && <SavedView />}
      {view === "essentials" && <EssentialsView />}

      <footer className="site-footer">
        <div className="footer-mark">
          <strong>PORTO</strong>
          <span>FIELD NOTES / EST. 2026</span>
        </div>
        <p>Independent editorial guidance. No paid placement, no tracking, no invented certainty.</p>
        <nav aria-label="Footer">
          <a href={internalUrl("/about")}>Methodology</a>
          <a href={internalUrl("/about#sources")}>Sources & image credits</a>
          <a href="https://visitporto.travel/en-GB/" target="_blank" rel="noreferrer">Official tourism ↗</a>
        </nav>
        <small>Information last reviewed 26 July 2026. Always confirm time-sensitive details.</small>
      </footer>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {(["discover", "explore", "guides", "saved", "essentials"] as View[]).map((item) => (
          <button key={item} onClick={() => openView(item)} className={view === item ? "active" : ""} aria-current={view === item ? "page" : undefined}>
            <span aria-hidden="true">
              {item === "discover" ? "⌂" : item === "explore" ? "⌕" : item === "guides" ? "≋" : item === "saved" ? "◇" : "i"}
            </span>
            {viewLabels[item]}
            {item === "saved" && savedCount > 0 && <b>{savedCount}</b>}
          </button>
        ))}
      </nav>
    </div>
  );
}
