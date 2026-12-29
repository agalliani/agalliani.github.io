import photo from '@/assets/images/work/pihex.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 20,
  title: { it: 'PiHEX', en: 'PiHEX' },
  text: {
    it: 'Elettronica di lettura per gli acceleratori ad alta luminosità, nel progetto PRIN 2022.',
    en: 'Readout electronics for high-luminosity accelerators, in the PRIN 2022 project.',
  },
  links: [
    {
      url: 'https://www.dei.unipd.it/system/files/PRIN2022_PiHEX_Gerardin_0.pdf',
      label: { it: 'Il progetto (PDF)', en: 'The project (PDF)' },
    },
  ],
  photo: {
    src: photo,
    alt: { it: 'Chip PiHEX al microscopio', en: 'PiHEX chips under the microscope' },
  },
} satisfies WorkItem
