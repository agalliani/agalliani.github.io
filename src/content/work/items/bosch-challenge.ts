import boschChallenge from '@/assets/images/work/bosch-challenge.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'prototypes',
  order: 10,
  title: { it: 'Making Sensor Tec!', en: 'Making Sensor Tec!' },
  text: {
    it: 'È una competizione di Bosch Sensortec che ho vinto in squadra, con un sistema che analizza i gas di scarico delle caldaie per prevederne i guasti.',
    en: 'It’s a Bosch Sensortec competition that I won as part of a team, with a system that analyses boiler exhaust gas to predict faults.',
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
