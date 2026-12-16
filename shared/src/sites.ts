import raw from "../sites.json" with { type: "json" }
export interface Manifest {
  base: string,
  sites: Record<string, SiteConfig>,
}

export interface SiteConfig {
  path: string,
  enabled?: boolean
}

export const manifest = raw satisfies Manifest
export type SiteId = keyof typeof manifest.sites
export const sites: Readonly<Record<SiteId, SiteConfig>> = manifest.sites
export const origin = "https://chanhi2000.github.io"

export const siteBase = (id: SiteId): string => `${manifest.base}/${sites[id].path}/`
export const siteUrl = (id: SiteId): string => `${origin}${siteBase(id)}`   // for cross-site links
export const isEnabled = (id: SiteId): boolean => sites[id].enabled !== false
