import type { WorkItem } from '../../types'

export default {
  group: 'software',
  order: 20,
  title: { it: 'Timeline Me', en: 'Timeline Me' },
  text: {
    it: 'Linee del tempo da creare ed esportare in pochi secondi.',
    en: 'Timelines you can create and export in seconds.',
  },
  links: [
    {
      url: 'https://agalliani.github.io/timeline-me/',
      label: { it: 'Provalo', en: 'Try it' },
    },
  ],
} satisfies WorkItem
