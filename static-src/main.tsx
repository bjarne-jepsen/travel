import { createRoot, hydrateRoot } from "react-dom/client";
import "../app/globals.css";
import { PortoGuide } from "../app/components/PortoGuide";
import { StaticAbout, StaticNotFound, StaticPlaceDetail } from "./routes";
import { placeBySlug } from "../data/places";
import { getSavedPlaces } from "../app/components/SaveButton";
import { syncSavedPlaceCache } from "../lib/saved-cache";

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  navigator.serviceWorker
    .register("/sw.js")
    .then(() => syncSavedPlaceCache(getSavedPlaces()))
    .catch(() => {
      // Every route remains complete online when service-worker registration is unavailable.
    });
}

let path = window.location.pathname.replace(/\/+$/, "") || "/";
const staticPlace = path.match(/\/places\/([^/]+)(?:\/index\.html)?$/);
path = path.endsWith("/about/index.html") || path.endsWith("/about")
  ? "/about"
  : staticPlace
    ? `/places/${staticPlace[1]}`
    : path.endsWith("/index.html") || window.location.protocol === "file:"
      ? "/"
      : path;
const placeMatch = path.match(/^\/places\/([^/]+)$/);

let content = <PortoGuide />;

if (path === "/about") {
  document.title = "About & methodology — Porto Field Notes";
  content = <StaticAbout />;
} else if (placeMatch) {
  const item = placeBySlug[decodeURIComponent(placeMatch[1])];
  if (item) {
    document.title = `${item.name} — Porto Field Notes`;
    content = <StaticPlaceDetail item={item} />;
  } else {
    document.title = "Place not found — Porto Field Notes";
    content = <StaticNotFound />;
  }
} else if (path !== "/" && path !== "/index.html") {
  document.title = "Page not found — Porto Field Notes";
  content = <StaticNotFound />;
}

const root = document.getElementById("root")!;
if (root.hasChildNodes()) hydrateRoot(root, content);
else createRoot(root).render(content);
