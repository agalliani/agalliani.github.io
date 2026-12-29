import type { Localized } from '../i18n/messages'

// The shapes the content files fill in. Components only ever receive these, so
// adding content never means touching a component.

/** Background/foreground pair of a page section (see layout/PageSection.vue). */
export type Tone = 'space' | 'high' | 'mid' | 'low' | 'air' | 'ground' | 'paper' | 'white' | 'soil'

export interface AltitudeBand {
  altitude: Localized
  title: Localized
  text: Localized
  tone: Tone
}

/** A decision taken or an intention. Logbook notes point to it by `id`. */
export interface MissionTopic {
  id: string
  title: Localized
  text: Localized
}

export interface NextStep {
  title: Localized
  text: Localized
  /** Completes the sentence "Closed when…". */
  doneWhen: Localized
}

export interface FlightStep {
  title: Localized
  text: Localized
}

/** The three-line summary shown beside a logbook entry. */
export interface LogbookNote {
  /** The id of a decision or intention in content/mission.ts. */
  topic: string
  choice: Localized
  number: Localized
  open: Localized
}

export interface WorkGroup {
  id: string
  title: Localized
}

export interface WorkLink {
  url: string
  label: Localized
}

export interface WorkItem {
  /** A group id from content/work/groups.ts. */
  group: string
  /** Position inside the group, lowest first. */
  order: number
  title: Localized
  text: Localized
  links?: WorkLink[]
}
