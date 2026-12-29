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

export interface WorkMedia {
  /** Imported from assets/images/work: a WebP, at most 900 px wide. */
  src: string
  width: number
  height: number
  alt: Localized
  /** A short silent MP4. `src` is then its still, shown until it plays. */
  video?: string
}

export interface WorkItem {
  /** A group id from content/work/groups.ts. */
  group: string
  /** Position inside the group, lowest first. */
  order: number
  title: Localized
  text: Localized
  links?: WorkLink[]
  /** Shown side by side under the text; the first one stands for the item on the home page. */
  media?: WorkMedia[]
}
