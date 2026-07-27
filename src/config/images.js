// =============================================================
// Image sources — swap these with your own photos anytime.
// Drop files in /public and use '/your-photo.jpg', or keep
// these curated stock URLs. MediaFrame gracefully falls back
// to an elegant gradient if an image fails to load.
// =============================================================

const u = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  factory: '/deca-microns-facility.jpg',
  lab: '/deca-mines.jpg',
  labMicroscope: '/deca-microns-lab.jpg',
  // Real, test-specific QC photos used as proof thumbnails on the Quality page.
  qcMastersizer: '/qc-mastersizer.jpg',
  qcTitration: '/qc-titration.jpg',
  qcWhitenessMeter: '/qc-whiteness-meter.jpg',
  // Powder-specific macro photography: use these for both product cards and detail pages.
  powderWhite: '/calcite-powder.jpg',
  // Real bag-stack photos used as the graphite-watermark backdrop behind
  // the two-mineral comparison panels on the home page.
  calcitePanelBg: '/calcite-panel-bg.jpg',
  dolomitePanelBg: '/dolomite-panel-bg.jpg',
  packaging: u('1586528116311-ad8dd3c8310d'),
  worldLogistics: u('1494412574643-ff11b0a5c1c3'),
  team: u('1521737604893-d14cc237f11d'),
  texture: '/dolomite-powder.jpg',
}

export default images
