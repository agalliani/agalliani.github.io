import falaphel3Daq from '@/assets/images/work/falaphel3-daq.webp'
import falaphel3Microscope from '@/assets/images/work/falaphel3-microscope.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 30,
  title: { it: 'Banco di misura di Falaphel-3', en: 'Falaphel-3 test bench' },
  text: {
    it: 'Per non fare tutte le misure a mano ho scritto un software in Python che comanda la scheda FPGA, lancia le misure e poi genera i grafici.',
    en: 'To avoid taking every measurement by hand I wrote Python software that drives the FPGA board, runs the measurements and then generates the plots.',
  },
  links: [
    {
      url: 'https://github.com/agalliani/falaphel3-daq',
      label: { it: 'Il codice', en: 'The code' },
    },
  ],
  media: [
    {
      src: falaphel3Daq,
      width: 900,
      height: 937,
      alt: {
        it: 'Il chip sulla scheda di test, collegata agli strumenti',
        en: 'The chip on its test board, wired to the instruments',
      },
    },
    {
      src: falaphel3Microscope,
      width: 900,
      height: 817,
      alt: {
        it: 'Il chip Falaphel-3 al microscopio',
        en: 'The Falaphel-3 chip under the microscope',
      },
    },
  ],
} satisfies WorkItem
