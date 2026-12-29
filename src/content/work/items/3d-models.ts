import modelBrick from '@/assets/images/work/model-brick.webp'
import modelMostClamp from '@/assets/images/work/model-most-clamp.webp'
import modelMostHandlebar from '@/assets/images/work/model-most-handlebar.webp'
import modelGiroSupport from '@/assets/images/work/model-giro-support.webp'
import modelOxymeterBox from '@/assets/images/work/model-oxymeter-box.webp'
import modelFalaphelMotherboard from '@/assets/images/work/model-falaphel-motherboard.webp'
import modelFalaphelHat from '@/assets/images/work/model-falaphel-hat.webp'
import modelQfn44Case from '@/assets/images/work/model-qfn44-case.webp'
import modelBncBox from '@/assets/images/work/model-bnc-box.webp'
import type { WorkItem } from '../../types'

// Only models Andrea confirmed as their own: ask before adding one.
export default {
  group: 'prototypes',
  order: 25,
  title: { it: 'Custodie e supporti in 3D', en: '3D enclosures and mounts' },
  text: {
    it: 'Schede e sensori hanno bisogno di custodie e supporti su misura, quindi li ho disegnati io in Fusion 360 per i progetti dell’università, dalle schede di Falaphel alle bici del Giro-E.',
    en: 'Boards and sensors need enclosures and mounts made to measure, so I designed them myself in Fusion 360 for the university projects, from the Falaphel boards to the Giro-E bikes.',
  },
  media: [
    {
      src: modelBrick,
      width: 271,
      height: 271,
      alt: { it: 'La custodia BRICK', en: 'The BRICK enclosure' },
    },
    {
      src: modelMostClamp,
      width: 600,
      height: 600,
      alt: { it: 'La fascetta per fissare i dispositivi MOST', en: 'The clamp that holds the MOST devices' },
    },
    {
      src: modelMostHandlebar,
      width: 600,
      height: 600,
      alt: { it: 'Il supporto da manubrio di MOST, con le schede montate al centro', en: 'The MOST handlebar mount, with the boards fitted at its centre' },
    },
    {
      src: modelGiroSupport,
      width: 271,
      height: 271,
      alt: { it: 'Il supporto per il Giro', en: 'The support for the Giro' },
    },
    {
      src: modelOxymeterBox,
      width: 600,
      height: 600,
      alt: { it: 'La scatola di Oxymeter', en: 'The Oxymeter box' },
    },
    {
      src: modelFalaphelMotherboard,
      width: 271,
      height: 271,
      alt: { it: 'La scheda madre di Falaphel', en: 'The Falaphel motherboard' },
    },
    {
      src: modelQfn44Case,
      width: 600,
      height: 600,
      alt: { it: 'La custodia per il socket QFN44', en: 'The case for the QFN44 socket' },
    },
    {
      src: modelBncBox,
      width: 600,
      height: 600,
      alt: { it: 'La scatola per i connettori BNC', en: 'The box for the BNC connectors' },
    },
    // Wide and last, so it fills the final row on a phone.
    {
      src: modelFalaphelHat,
      width: 800,
      height: 433,
      alt: { it: 'La copertura in due pezzi per Falaphel', en: 'The two-piece cover for Falaphel' },
    },
  ],
} satisfies WorkItem
