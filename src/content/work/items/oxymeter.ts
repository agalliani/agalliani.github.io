import type { WorkItem } from '../../types'

export default {
  group: 'software',
  order: 10,
  title: { it: 'Oxymeter', en: 'Oxymeter' },
  text: {
    it: 'È nato come prototipo indossabile e ora, dopo diversi cambi di rotta, sta diventando un esperimento web sull’ossigeno in alta quota.',
    en: 'It started as a wearable prototype and now, after several changes of direction, it’s becoming a web experiment about oxygen at altitude.',
  },
  links: [
    {
      url: 'https://www.oxymeter.it/',
      label: { it: 'Il sito', en: 'The website' },
    },
  ],
} satisfies WorkItem
