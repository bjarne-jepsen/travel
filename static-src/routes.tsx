import type { Place } from "../lib/types";
import { places } from "../data/places";
import { SaveButton } from "../app/components/SaveButton";
import { DirectionsLink, distanceKm } from "../app/components/TripTools";
import { assetUrl, internalUrl, responsiveSrcSet } from "../lib/portable-urls";

export function StaticPlaceDetail({ item }: { item: Place }) {
  const related = places
    .filter(
      (candidate) =>
        candidate.slug !== item.slug &&
        (candidate.areaId === item.areaId ||
          candidate.category === item.category ||
          candidate.tags.some((tag) => item.tags.includes(tag))),
    )
    .sort((first, second) => {
      const firstSameArea = first.areaId === item.areaId ? 1 : 0;
      const secondSameArea = second.areaId === item.areaId ? 1 : 0;
      if (firstSameArea !== secondSameArea) return secondSameArea - firstSameArea;
      return distanceKm(item.coordinates, first.coordinates) - distanceKm(item.coordinates, second.coordinates);
    })
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": item.category === "Food" ? "FoodEstablishment" : item.category === "Bars" ? "BarOrPub" : item.category === "Shopping" ? "Store" : "TouristAttraction",
    name: item.name,
    description: item.summary,
    address: item.address,
    geo: {
      "@type": "GeoCoordinates",
      latitude: item.coordinates.lat,
      longitude: item.coordinates.lng,
    },
    url: item.officialUrl,
  };

  return (
    <main className="detail-shell" id="main-content">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <nav className="detail-topbar" aria-label="Place navigation">
        <a href={internalUrl("/#explore")}>← Back to explore</a>
        <a href={internalUrl("/")}>Porto Field Notes</a>
      </nav>
      <section className="detail-hero">
        <div className="detail-hero-copy">
          <p className="eyebrow">
            {item.category} / {item.neighborhood}
          </p>
          <h1>{item.name}</h1>
          <p>{item.summary}</p>
          <div className="detail-actions">
            <DirectionsLink className="button primary" item={item} />
            <SaveButton slug={item.slug} />
          </div>
        </div>
        {item.image ? (
          <figure className="detail-image">
            <img
              src={assetUrl(item.image)}
              srcSet={responsiveSrcSet(item.image)}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt={item.imageAlt || ""}
            />
            {item.imageCredit && (
              <figcaption className="image-credit">
                <span>{item.imageCaption || item.imageAlt}</span>
                <span>
                  Photo: <a href={item.imageCreditUrl} target="_blank" rel="noreferrer">{item.imageCredit}</a>
                  {" · "}
                  <a href={item.imageLicenseUrl} target="_blank" rel="noreferrer">{item.imageLicense}</a>
                </span>
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="detail-color-block">
            <strong>{item.neighborhood}</strong>
          </div>
        )}
      </section>
      <section className="detail-body">
        <article className="detail-editorial">
          <p className="eyebrow">Why it earns your time</p>
          <h2>The field note</h2>
          <p>{item.why}</p>
          {item.references && item.references.length > 0 && (
            <aside className="reference-panel" aria-labelledby={`references-${item.slug}`}>
              <p className="eyebrow" id={`references-${item.slug}`}>Other lenses</p>
              <ul>
                {item.references.map((reference) => (
                  <li key={`${reference.role}-${reference.url}`}>
                    <span>{reference.role}</span>
                    <a href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a>
                    <p>{reference.detail}</p>
                  </li>
                ))}
              </ul>
            </aside>
          )}
          {item.caution && (
            <aside className="caution-box">
              <strong>Worth knowing</strong>
              <p>{item.caution}</p>
            </aside>
          )}
        </article>
        <aside className="detail-practical">
          <p className="eyebrow">Plan the visit</p>
          <h2>Practical details</h2>
          <dl className="detail-facts">
            <div><dt>Best time</dt><dd>{item.bestTime}</dd></div>
            {item.closedOn && <div><dt>Usually closed</dt><dd>{item.closedOn}</dd></div>}
            <div><dt>Allow</dt><dd>{item.duration}</dd></div>
            <div><dt>Price indication</dt><dd>{item.price}</dd></div>
            {item.rating && <div><dt>Field Notes rating*</dt><dd className="detail-rating">{item.rating.toFixed(1)} / 5</dd></div>}
            <div><dt>Reservations</dt><dd>{item.reservation}</dd></div>
            <div><dt>Address</dt><dd>{item.address}</dd></div>
            <div><dt>Access & terrain</dt><dd>{item.accessibility}</dd></div>
          </dl>
          <p className="source-line">
            Verified {item.verified}. Source:{" "}
            <a href={item.officialUrl} target="_blank" rel="noreferrer">
              {item.source} ↗
            </a>
            . Confirm time-sensitive details directly.
          </p>
          <ul className="tag-list" aria-label="Tags">
            {item.tags.map((tag) => <li key={tag}>{tag.replace("-", " ")}</li>)}
          </ul>
        </aside>
      </section>
      <section className="detail-related">
        <p className="eyebrow">Nearby in spirit or geography</p>
        <h2>Keep walking</h2>
        <div className="results-grid">
          {related.map((candidate, index) => (
            <article className="place-card" key={candidate.slug}>
              {candidate.image ? (
                <a className={candidate.imageEditorial ? "place-card-image is-editorial" : "place-card-image"} href={internalUrl(`/places/${candidate.slug}/`)}>
                  <img
                    src={assetUrl(candidate.image)}
                    srcSet={responsiveSrcSet(candidate.image)}
                    sizes="(max-width: 800px) calc(100vw - 24px), 33vw"
                    alt={candidate.imageAlt || ""}
                    loading="lazy"
                  />
                  <span className="image-index">0{index + 1}</span>
                </a>
              ) : (
                <a className={`place-card-block tone-${index}`} href={internalUrl(`/places/${candidate.slug}/`)}>
                  <span>{candidate.category}</span>
                  <strong>{candidate.neighborhood}</strong>
                  <i aria-hidden="true" />
                </a>
              )}
              <div className="place-card-body">
                <div className="place-card-meta">
                  <span>{candidate.category}</span><span>{candidate.duration}</span><span>{candidate.price}</span>
                  {candidate.rating && <span className="field-rating" title="Subjective Porto Field Notes rating">{candidate.rating.toFixed(1)} / 5*</span>}
                </div>
                <div className="place-card-title">
                  <h3><a href={internalUrl(`/places/${candidate.slug}/`)}>{candidate.name}</a></h3>
                  <SaveButton slug={candidate.slug} compact />
                </div>
                <p>{candidate.summary}</p>
                <div className="place-card-footer">
                  <span>{candidate.neighborhood}</span>
                  <a href={internalUrl(`/places/${candidate.slug}/`)}>Field note ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function StaticAbout() {
  return (
    <main className="about-page">
      <a className="inline-link" href={internalUrl("/")}>← Porto Field Notes</a>
      <p className="eyebrow" style={{ marginTop: 70 }}>About the guide</p>
      <h1>Edited for usefulness, not volume.</h1>
      <p className="about-lede">
        Porto Field Notes is a compact, independent city companion. It favors places with a
        clear reason to visit, then tells you when terrain, crowds, cost or changing conditions
        may alter the experience.
      </p>
      <section className="about-section">
        <h2>How places are selected</h2>
        <p>
          The collection holds {places.length} entries: major landmarks, neighborhood anchors and smaller
          places that make a day coherent. Selection considers editorial distinctiveness,
          geographic usefulness, current operation, source quality and whether the place adds
          something not already covered nearby. There is no paid placement.
        </p>
        <p className="rating-method">
          Food, Bars and Shopping entries carry a Field Notes rating*. It is a five-point
          editorial synthesis of distinctiveness, quality, sense of place, consistency across
          trusted sources and practical value—not an average of customer reviews. 4.0 means
          worth choosing for the right itinerary, 4.5 is a strong recommendation and 5.0 is
          exceptional or trip-shaping.
        </p>
      </section>
      <section className="about-section">
        <h2>Verification</h2>
        <p>
          Facts are checked first against official venue, municipal, transport and tourism
          sources. Each field note shows its source and the date last reviewed. Opening hours,
          ticket prices, transport service, access routes and reservation policies change; the
          linked official source remains the final authority. Review dates are maintained per
          record so a recently checked venue does not imply that every entry was checked that day.
        </p>
      </section>
      <section className="about-section">
        <h2>Accessibility & cautions</h2>
        <p>
          Accessibility notes describe surfaces, gradients, stairs and known venue provisions
          without promising that a route will meet every traveler’s needs. Safety guidance is
          contextual: crowded trams, exposed breakwaters, steep shortcuts and late-night
          transport limits—not broad labels applied to entire neighborhoods.
        </p>
      </section>
      <section className="about-section" id="sources">
        <h2>Sources & image credits</h2>
        <p>
          Every field note keeps operational verification separate from editorial judgment.
          Hours, prices, reservations, transport and access are checked against the venue or a
          public authority. Core references include <a href="https://visitporto.travel/en-GB/" target="_blank" rel="noreferrer">Visit Porto</a>,{" "}
          <a href="https://www.visitportugal.com/en/content/top-10-porto" target="_blank" rel="noreferrer">Visit Portugal</a>,{" "}
          <a href="https://www.patrimoniocultural.gov.pt/" target="_blank" rel="noreferrer">Património Cultural</a>,{" "}
          <a href="https://en.metrodoporto.pt/" target="_blank" rel="noreferrer">Metro do Porto</a>,{" "}
          <a href="https://andante.pt/en/" target="_blank" rel="noreferrer">Andante</a>,{" "}
          <a href="https://stcp.pt/en/" target="_blank" rel="noreferrer">STCP</a> and each venue’s official site.
        </p>
        <p>
          Selected entries add an “Other lenses” panel. Independent judgment links directly to
          a place-specific selection, award or argued review from the <a href="https://guide.michelin.com/en/article/features/the-michelin-guide-101" target="_blank" rel="noreferrer">MICHELIN Guide</a>,{" "}
          <a href="https://expresso.pt/boa-cama-boa-mesa/restaurantes-gastronomia/2026-04-21-premios-guia-boa-cama-boa-mesa-vitor-matos-e-o-chef-do-ano-2026-94e99206" target="_blank" rel="noreferrer">Boa Cama Boa Mesa</a> or{" "}
          <a href="https://mesamarcada.com/" target="_blank" rel="noreferrer">Mesa Marcada</a>.
          Institutional context links to the public record behind the place, including{" "}
          <a href="https://www.ivdp.pt/en/" target="_blank" rel="noreferrer">IVDP</a>,{" "}
          <a href="https://whc.unesco.org/en/list/755" target="_blank" rel="noreferrer">UNESCO</a>,{" "}
          <a href="https://www.monumentos.gov.pt/" target="_blank" rel="noreferrer">SIPA</a>,{" "}
          <a href="https://casadaarquitectura.pt/" target="_blank" rel="noreferrer">Casa da Arquitectura</a> and{" "}
          <a href="https://fims.up.pt/" target="_blank" rel="noreferrer">FIMS</a>.
        </p>
        <p className="source-legend">
          These references are additional viewpoints, not ingredients in a score average. When
          no suitable direct reference exists, the recommendation is plainly the judgment of
          Porto Field Notes. User-review rankings, affiliate listicles and paid placement are
          not cited as evidence.
        </p>
        <ul>
          <li>Ribeira & Dom Luís I Bridge — Dale Cruse, CC BY 4.0.</li>
          <li>São Bento entrance hall — Michael Gaylard, CC BY 4.0.</li>
          <li>Felgueiras Lighthouse — Islander61, CC BY-SA 4.0.</li>
          <li>Casa da Música — Marioleal, public domain.</li>
          <li>Palácio de Cristal Gardens — Portuguese_eyes, CC BY-SA 2.0.</li>
          <li>Mercado do Bolhão — Vitor Oliveira, CC BY-SA 2.0.</li>
          <li>Additional Creative Commons venue photography — linked creator, source and license details appear beneath each photograph.</li>
          <li>Social preview — purpose-made generated editorial artwork.</li>
        </ul>
      </section>
      <section className="about-section">
        <h2>Privacy</h2>
        <p>
          The site uses no advertising trackers or behavioral analytics. Saved places stay in
          your browser’s local storage and are not sent to an account or cloud service. “Sort near
          me” asks for location only after you choose it, keeps the coordinate in the current browser
          session, and reports approximate straight-line distance. A trip-base address stays in this
          browser until you clear it and is shared with Google only when you open a directions link.
        </p>
      </section>
    </main>
  );
}

export function StaticNotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / Wrong turn</p>
      <h1>This lane doesn’t lead anywhere.</h1>
      <p>Return to the guide and pick up the city from a known landmark.</p>
      <a className="button primary" href={internalUrl("/")}>Back to Porto Field Notes</a>
    </main>
  );
}
