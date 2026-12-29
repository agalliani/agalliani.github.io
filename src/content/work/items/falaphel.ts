import falaphel from '@/assets/images/work/falaphel.webp'
import falaphelScreen from '@/assets/images/work/falaphel-screen.webp'
import falaphelLayout from '@/assets/images/work/falaphel-layout.webp'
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
  media: [
    {
      src: falaphel,
      width: 1200,
      height: 849,
      alt: {
        it: 'Il chip Falaphel al microscopio',
        en: 'The Falaphel chip under the microscope',
      },
    },
    {
      src: falaphelScreen,
      width: 800,
      height: 853,
      alt: {
        it: 'Il chip ingrandito sullo schermo del microscopio',
        en: 'The chip enlarged on the microscope’s screen',
      },
    },
    {
      src: falaphelLayout,
      width: 800,
      height: 593,
      alt: {
        it: 'Il disegno di una parte della matrice del chip',
        en: 'The layout of part of the chip’s matrix',
      },
    },
  ],
} satisfies WorkItem
