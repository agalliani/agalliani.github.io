import falaphel from '@/assets/images/work/falaphel.webp'
import falaphelScreen from '@/assets/images/work/falaphel-screen.webp'
import falaphelLayout from '@/assets/images/work/falaphel-layout.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 10,
  title: { it: 'Falaphel', en: 'Falaphel' },
  text: {
    it: 'Ho progettato circuiti a 28 nanometri per portare i segnali dei rivelatori di particelle su fotonica al silicio, e una volta prodotti li ho anche misurati.',
    en: 'I designed 28-nanometre circuits that carry the signals of particle detectors onto silicon photonics, and once they were made I measured them too.',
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
