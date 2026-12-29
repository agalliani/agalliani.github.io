import photo from '@/assets/images/work/falaphel3-daq.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 30,
  title: { it: 'Banco di misura di Falaphel-3', en: 'Falaphel-3 test bench' },
  text: {
    it: 'Un software Python comanda la scheda FPGA, lancia le misure e genera i grafici.',
    en: 'Python software drives the FPGA board, runs the measurements and generates the plots.',
  },
  links: [
    {
      url: 'https://github.com/agalliani/falaphel3-daq',
      label: { it: 'Il codice', en: 'The code' },
    },
  ],
  photo: {
    src: photo,
    alt: { it: 'Il chip sulla scheda di test, collegata agli strumenti', en: 'The chip on its test board, wired to the instruments' },
  },
} satisfies WorkItem
