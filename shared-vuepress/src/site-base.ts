import { manifest, type SiteId } from "@bookshelf/shared"

export const siteBaes = (id: SiteId) => 
  `${manifest?.base}/${manifest?.sites[id]?.path}/`