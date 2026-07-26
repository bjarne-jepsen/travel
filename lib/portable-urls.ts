import responsiveImages from "../data/responsive-images.json";

let staticPrefix = "";

type ResponsiveCandidate = { src: string; width: number };
type ResponsiveEntry = { candidates: ResponsiveCandidate[] };

const imageManifest = responsiveImages.images as Record<string, ResponsiveEntry>;

export function setStaticPrefix(prefix: string) {
  staticPrefix = prefix;
}

const routePrefix = () => {
  if (typeof window === "undefined") return staticPrefix;
  const pathname = window.location.pathname;
  if (pathname.includes("/places/")) return "../../";
  if (pathname.includes("/about/")) return "../";
  return "";
};

export function assetUrl(path: string) {
  return `${routePrefix()}${path.replace(/^\/+/, "")}`;
}

export function internalUrl(href: string) {
  if (!href.startsWith("/")) return href;

  const [pathname, hash = ""] = href.split("#", 2);
  let target = "index.html";

  if (pathname === "/about" || pathname === "/about/") {
    target = "about/index.html";
  } else if (pathname.startsWith("/places/")) {
    target = `${pathname.replace(/^\/+|\/+$/g, "")}/index.html`;
  }

  return `${routePrefix()}${target}${hash ? `#${hash}` : ""}`;
}

export function responsiveSrcSet(path: string) {
  const candidates = responsiveImageCandidates(path);
  return candidates.length
    ? candidates.map(({ src, width }) => `${assetUrl(src)} ${width}w`).join(", ")
    : undefined;
}

export function responsiveImageCandidates(path: string): ResponsiveCandidate[] {
  const key = path.replace(/^\/+/, "").replace(/^images\//, "");
  return imageManifest[key]?.candidates || [];
}
