import { HERO_PHOTOS } from "@/lib/content";
import { asset } from "@/lib/paths";

// Picks a photo before first paint, so the static page shows a different one on
// each load without a visible swap. Only the shown photo is downloaded (the
// others are display:none and lazy). Without JavaScript the first one shows.
// The chosen photo is the largest thing on screen, so it loads eagerly and first.
const PICK = `(function(s){var m=s.previousElementSibling,n=Math.floor(Math.random()*${HERO_PHOTOS.length}),i=m.children[n];m.setAttribute("data-pick",n);if(i){i.loading="eager";i.fetchPriority="high"}})(document.currentScript)`;

export default function HeroPhoto() {
  return (
    <>
      <div className="hero-media" suppressHydrationWarning>
        {HERO_PHOTOS.map((p) => (
          <img key={p.src} src={asset(p.src)} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
        ))}
      </div>
      <script dangerouslySetInnerHTML={{ __html: PICK }} />
    </>
  );
}
