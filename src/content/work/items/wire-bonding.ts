import wireBonding from '@/assets/images/work/wire-bonding.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 35,
  title: { it: 'Dal chip alla scheda', en: 'From chip to board' },
  text: {
    it: 'Per misurare un chip bisogna prima montarlo su una scheda, quindi ho progettato anche quelle e ho seguito il wire bonding, cioè i fili sottilissimi che li collegano, all’INFN di Torino e Milano.',
    en: 'To measure a chip you first have to mount it on a board, so I designed those too and supervised the wire bonding, the very thin wires that connect the two, at INFN in Turin and Milan.',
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
