import wireBonding from '@/assets/images/work/wire-bonding.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 35,
  title: { it: 'Dal chip alla scheda', en: 'From chip to board' },
  text: {
    it: 'Ho progettato le schede su cui montare i chip e seguito il wire bonding all’INFN di Torino e Milano.',
    en: 'I designed the boards the chips are mounted on and supervised the wire bonding at INFN in Turin and Milan.',
  },
  media: [
    {
      src: wireBonding,
      width: 900,
      height: 635,
      alt: {
        it: 'Una delle schede viola su cui è montato il chip',
        en: 'One of the purple boards the chip is mounted on',
      },
    },
  ],
} satisfies WorkItem
