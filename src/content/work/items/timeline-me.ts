import type { WorkItem } from '../../types'

export default {
  group: 'software',
  order: 20,
  title: { it: 'Timeline Me', en: 'Timeline Me' },
  text: {
    it: 'Disegnare a mano una linea del tempo per una presentazione è scomodo, quindi ho fatto uno strumento che la crea e la esporta in pochi secondi.',
    en: 'Drawing a timeline by hand for a presentation is a nuisance, so I made a tool that creates and exports one in seconds.',
  },
  links: [
    {
      url: 'https://agalliani.github.io/timeline-me/',
      label: { it: 'Provalo', en: 'Try it' },
    },
  ],
} satisfies WorkItem
