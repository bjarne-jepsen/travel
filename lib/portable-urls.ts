let staticPrefix = "";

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
  const clean = path.replace(/^\/+/, "");
  const extension = clean.match(/\.[^.]+$/)?.[0] || "";
  const stem = clean.slice(0, -extension.length).replace(/^images\//, "");
  return [480, 960, 1440]
    .map((width) => `${assetUrl(`/images/responsive/${stem}-${width}${extension}`)} ${width}w`)
    .join(", ");
}
