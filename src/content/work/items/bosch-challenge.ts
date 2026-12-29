import boschChallenge from '@/assets/images/work/bosch-challenge.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'prototypes',
  order: 10,
  title: { it: 'Making Sensor Tec!', en: 'Making Sensor Tec!' },
  text: {
    it: 'La competizione di Bosch Sensortec, vinta in squadra con un sistema che prevede i guasti delle caldaie.',
    en: 'Bosch Sensortec’s competition, won as a team with a system that predicts boiler faults.',
  },
  media: [
    {
      src: boschChallenge,
      width: 900,
      height: 900,
      alt: {
        it: 'Il cartellino di Andrea Galliani alla finale della competizione Bosch Sensortec',
        en: 'Andrea Galliani’s badge at the Bosch Sensortec competition final',
      },
    },
  ],
} satisfies WorkItem
