/**
 * Optimised WebP images in /public/images, generated from the company
 * brochure. Each entry lists the intrinsic size and the widths available
 * as `/images/<name>-<width>.webp`.
 */
export const images = {
  'resort-elevation': { w: 1600, h: 902, sizes: [640, 1280, 1600] },
  'resort-aerial': { w: 1600, h: 900, sizes: [640, 1280, 1600] },
  'resort-arch': { w: 1600, h: 900, sizes: [640, 1280, 1600] },
  'resort-huts': { w: 1600, h: 900, sizes: [640, 1280, 1600] },
  'resort-pool': { w: 1600, h: 901, sizes: [640, 1280, 1600] },
  'resort-lounge': { w: 1600, h: 902, sizes: [640, 1280, 1600] },
  'home-residence': { w: 1280, h: 721, sizes: [640, 1280] },
  'home-kerala-courtyard': { w: 1280, h: 709, sizes: [640, 1280] },
  'home-kerala-evening': { w: 1280, h: 714, sizes: [640, 1280] },
  'home-contemporary': { w: 908, h: 1438, sizes: [640, 908] },
  'home-truss-roof': { w: 1600, h: 1221, sizes: [640, 1280, 1600] },
  'site-slab': { w: 1280, h: 720, sizes: [640, 1280] },
  'interior-living': { w: 919, h: 1525, sizes: [640, 919] },
  'interior-kitchen': { w: 901, h: 1507, sizes: [640, 901] },
  'interior-staircase': { w: 908, h: 1470, sizes: [640, 908] },
  'interior-bathroom': { w: 904, h: 1526, sizes: [640, 904] },
  'interior-ceiling': { w: 1280, h: 720, sizes: [640, 1280] },
};

export function imageSet(name) {
  const meta = images[name];
  if (!meta) throw new Error(`Unknown image: ${name}`);
  const largest = meta.sizes[meta.sizes.length - 1];
  return {
    src: `/images/${name}-${largest}.webp`,
    srcSet: meta.sizes.map((s) => `/images/${name}-${s}.webp ${s}w`).join(', '),
    width: meta.w,
    height: meta.h,
    portrait: meta.h > meta.w,
  };
}
