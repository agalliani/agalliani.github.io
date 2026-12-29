import pihex from '@/assets/images/work/pihex.webp'
import pihexLayout from '@/assets/images/work/pihex-layout.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 20,
  title: { it: 'PiHEX', en: 'PiHEX' },
  text: {
    it: 'Sono prototipi di chip che ho progettato per leggere i segnali negli acceleratori ad alta luminosità, dentro un progetto PRIN 2022.',
    en: 'These are prototype chips I designed to read out signals in high-luminosity accelerators, as part of a PRIN 2022 project.',
  },
  links: [
    {
      url: 'https://www.dei.unipd.it/system/files/PRIN2022_PiHEX_Gerardin_0.pdf',
      label: { it: 'Il progetto (PDF)', en: 'The project (PDF)' },
    },
  ],
  media: [
    {
      src: pihex,
      width: 900,
      height: 743,
      alt: {
        it: 'Chip PiHEX al microscopio',
        en: 'PiHEX chips under the microscope',
      },
    },
    {
      src: pihexLayout,
      width: 640,
      height: 927,
      alt: {
        it: 'Il disegno del chip',
        en: 'The chip layout',
      },
    },
  ],
} satisfies WorkItem
