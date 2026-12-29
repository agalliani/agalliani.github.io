import type { Localized } from '../i18n/messages'

// The shapes the content files fill in. Components only ever receive these, so
// adding content never means touching a component.

/** Background/foreground pair of a page section (see layout/PageSection.vue). */
export type Tone = 'space' | 'high' | 'mid' | 'low' | 'air' | 'ground' | 'paper' | 'white' | 'soil'

export interface WorkGroup {
  id: string
  title: Localized
}

export interface WorkLink {
  url: string
  label: Localized
}

export interface WorkPhoto {
  /** Imported from assets/images/work: 960×720 WebP. */
  src: string
  alt: Localized
}

export interface WorkItem {
  /** A group id from content/work/groups.ts. */
  group: string
  /** Position inside the group, lowest first. */
  order: number
  title: Localized
  text: Localized
  links?: WorkLink[]
  photo?: WorkPhoto
}
