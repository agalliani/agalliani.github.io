import type { WorkItem } from '../../types'

export default {
  group: 'software',
  order: 10,
  title: { it: 'Oxymeter', en: 'Oxymeter' },
  text: {
    it: 'Nato come prototipo indossabile, dopo diversi cambi di rotta sta diventando un esperimento web sull’ossigeno in alta quota.',
    en: 'It began as a wearable prototype and, after several pivots, is becoming a web experiment about oxygen at altitude.',
  },
  links: [
    {
      url: 'https://www.oxymeter.it/',
      label: { it: 'Il sito', en: 'The website' },
    },
  ],
} satisfies WorkItem
