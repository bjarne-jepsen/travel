import { renderToString } from "react-dom/server";
import { PortoGuide } from "../app/components/PortoGuide";
import { placeBySlug } from "../data/places";
import { setStaticPrefix } from "../lib/portable-urls";
import { StaticAbout, StaticNotFound, StaticPlaceDetail } from "./routes";

export function renderRoute(pathname: string, prefix = "") {
  setStaticPrefix(prefix);
  const placeMatch = pathname.match(/^\/places\/([^/]+)\/?$/);
  if (pathname === "/about") return renderToString(<StaticAbout />);
  if (placeMatch) {
    const item = placeBySlug[decodeURIComponent(placeMatch[1])];
    return renderToString(item ? <StaticPlaceDetail item={item} /> : <StaticNotFound />);
  }
  if (pathname !== "/") return renderToString(<StaticNotFound />);
  return renderToString(<PortoGuide />);
}
