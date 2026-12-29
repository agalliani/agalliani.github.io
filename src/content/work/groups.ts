import type { WorkGroup } from '../types'

/** The sections of the work page, in order. An empty group is not shown. */
export const workGroups: WorkGroup[] = [
  { id: 'chips', title: { it: 'Chip e misure', en: 'Chips and measurements' } },
  { id: 'prototypes', title: { it: 'Sensori e prototipi', en: 'Sensors and prototypes' } },
  { id: 'software', title: { it: 'Software', en: 'Software' } },
]
