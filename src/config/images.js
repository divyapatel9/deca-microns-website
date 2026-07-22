// =============================================================
// Image sources — swap these with your own photos anytime.
// Drop files in /public and use '/your-photo.jpg', or keep
// these curated stock URLs. MediaFrame gracefully falls back
// to an elegant gradient if an image fails to load.
// =============================================================

const u = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  heroQuarry: u('1578662996442-48f60103fc96'), // limestone / stone texture
  factory: u('1565939574-3d4f0c4b3f5e'),
  factoryLine: u('1581091226825-a6a2a5aee158'),
  lab: u('1581093588401-fbb62a02f120'),
  labMicroscope: u('1532187863486-abf9dbad1b69'),
  // Powder-specific macro photography: use these for both product cards and detail pages.
  powderWhite: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=85',
  calcite: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=85',
  dolomite: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1400&q=85',
  packaging: u('1586528116311-ad8dd3c8310d'),
  worldLogistics: u('1494412574643-ff11b0a5c1c3'),
  team: u('1521737604893-d14cc237f11d'),
  texture: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1400&q=85',
}

export default images
