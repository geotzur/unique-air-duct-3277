export interface ImageManifest {
  hero?: string | null;
  hero_portrait?: string | null;
  about?: string | null;
  cta_bg?: string | null;
  services?: Record<string, string | null>;
  areas?: Record<string, string | null>;
  before_after?: Record<string, { before: string; after: string }>;
  reuse_map?: Record<string, string>;
}

const manifest: ImageManifest = {
  hero: '/images/hero.jpg',
  about: '/images/about-team.jpg',
  cta_bg: '/images/cta-background.jpg',
  services: {
    'air-duct-sanitizing': '/images/service-air-duct-sanitizing.jpg',
    'commercial-air-duct-cleaning': '/images/service-commercial-air-duct-cleaning.jpg',
    'dryer-vent-cleaning': '/images/service-dryer-vent-cleaning.jpg',
    'residential-air-duct-cleaning': '/images/service-residential-air-duct-cleaning.jpg',
  },
  areas: {
    'los-angeles': '/images/area-los-angeles.jpg',
    'pasadena': '/images/area-pasadena.jpg',
    'san-fernando-valley': '/images/area-san-fernando-valley.jpg',
  },
  before_after: {
    'residential-air-duct-cleaning': {
      before: '/images/before-residential-air-duct-cleaning.jpg',
      after: '/images/after-residential-air-duct-cleaning.jpg',
    },
  },
};

function firstAvailable(m: ImageManifest | null, ...candidates: (string | null | undefined)[]): string | null {
  for (const c of candidates) { if (c) return c; }
  if (!m) return null;
  const pool = [
    m.hero, m.cta_bg, m.about,
    ...Object.values(m.services ?? {}),
    ...Object.values(m.areas ?? {}),
  ].filter(Boolean) as string[];
  return pool[0] ?? null;
}

export function getServiceImage(slug: string): string | null {
  return firstAvailable(manifest, manifest.services?.[slug], manifest.cta_bg, manifest.hero);
}
export function getAreaImage(slug: string): string | null {
  return firstAvailable(manifest, manifest.areas?.[slug], manifest.hero);
}
export function getHeroImage(): string | null {
  return firstAvailable(manifest, manifest.hero, manifest.cta_bg, manifest.about);
}
export function getAboutImage(): string | null {
  return firstAvailable(manifest, manifest.about, manifest.hero);
}
export function getCtaImage(): string | null {
  return firstAvailable(manifest, manifest.cta_bg, manifest.hero, manifest.about);
}
export function getBeforeAfterImages(slug: string): { before: string; after: string } | null {
  return manifest.before_after?.[slug] ?? null;
}

export { manifest };
