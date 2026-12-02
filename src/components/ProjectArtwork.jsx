function CurrencyArtwork() {
  return (
    <div className="artwork currency-art" aria-hidden="true">
      <div className="art-window-bar"><span /><span /><span /><i>currency / 01</i></div>
      <div className="currency-panel">
        <div className="currency-panel-top"><span>CONVERSION</span><span>LIVE RATE</span></div>
        <div className="currency-value">1,000 <small>USD</small></div>
        <div className="currency-divider"><span>↓</span></div>
        <div className="currency-value converted">278,450 <small>PKR</small></div>
        <div className="currency-foot"><span>Illustrative interface preview</span><span>↗</span></div>
      </div>
      <div className="art-index">01 — EXCHANGE</div>
    </div>
  )
}

function FoodArtwork() {
  return (
    <div className="artwork food-art" aria-hidden="true">
      <div className="food-topline"><span>THE EVERYDAY TABLE</span><span>VOL. 01</span></div>
      <div className="food-layout">
        <div className="food-copy"><span className="food-kicker">GOOD FOOD, MADE SIMPLE</span><b>Find your<br /><em>next favourite.</em></b><span className="food-underline" /></div>
        <div className="food-image food-image-one"><span>01</span></div>
        <div className="food-image food-image-two"><span>02</span></div>
      </div>
      <div className="food-bottom"><span>RECIPES / NOTES / IDEAS</span><span>↗</span></div>
    </div>
  )
}

function VisionArtwork() {
  return (
    <div className="artwork vision-art" aria-hidden="true">
      <div className="vision-toolbar"><span>MODEL / PREVIEW</span><span>FRAME_024</span></div>
      <div className="vision-scene">
        <div className="portrait-shape portrait-one"><i /></div>
        <div className="portrait-shape portrait-two"><i /></div>
        <div className="detect-box detect-one"><b>face</b><span>0.97</span></div>
        <div className="detect-box detect-two"><b>face</b><span>0.94</span></div>
        <div className="crosshair crosshair-a" /><div className="crosshair crosshair-b" />
      </div>
      <div className="vision-bottom"><span>DETECTION PREVIEW</span><span>640 × 640</span></div>
    </div>
  )
}

function DocumentArtwork() {
  return (
    <div className="artwork document-art" aria-hidden="true">
      <div className="document-sheet">
        <div className="doc-label">DOCUMENT REVIEW / 004</div>
        <div className="doc-title-line" />
        <div className="doc-line long" /><div className="doc-line" /><div className="doc-line medium" />
        <div className="doc-highlight"><span>REVIEW</span><div className="doc-line long" /><div className="doc-line medium" /></div>
        <div className="doc-line long" /><div className="doc-line short" />
        <div className="doc-stamp">FLAGGED<br />FOR REVIEW</div>
      </div>
      <div className="document-side-note">PRESERVE ORIGINAL<br />·<br />REVIEW CHANGES</div>
    </div>
  )
}

const artworkByKind = {
  currency: CurrencyArtwork,
  food: FoodArtwork,
  vision: VisionArtwork,
  document: DocumentArtwork,
}

export default function ProjectArtwork({ kind }) {
  const Artwork = artworkByKind[kind] ?? CurrencyArtwork
  return <Artwork />
}
