import photo from '@/assets/images/work/falaphel.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 10,
  title: { it: 'Falaphel', en: 'Falaphel' },
  text: {
    it: 'Circuiti mixed-signal a 28 nanometri per portare i segnali su fotonica al silicio, progettati e misurati.',
    en: 'Mixed-signal circuits in 28-nanometre technology for silicon photonics, designed and measured.',
  },
  links: [
    {
      url: 'https://www.sciencedirect.com/science/article/abs/pii/S0168900224007885',
      label: { it: 'L’articolo', en: 'The paper' },
    },
  ],
  photo: {
    src: photo,
    alt: { it: 'Il chip Falaphel al microscopio', en: 'The Falaphel chip under the microscope' },
  },
} satisfies WorkItem
