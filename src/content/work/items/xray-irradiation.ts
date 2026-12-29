import xraySign from '@/assets/images/work/xray-sign.webp'
import xraySignVideo from '@/assets/images/work/xray-sign.mp4'
import xrayRoom from '@/assets/images/work/xray-room.webp'
import type { WorkItem } from '../../types'

export default {
  group: 'chips',
  order: 40,
  title: { it: 'Irraggiamento a raggi\u00a0X', en: 'X-ray irradiation' },
  text: {
    it: 'All’INFN di Padova ho gestito l’acquisizione dei dati del primo chip di Falaphel, la versione flash ADC, durante e dopo l’esposizione.',
    en: 'At INFN Padova I ran the data acquisition for the first Falaphel chip, the flash ADC version, during and after exposure.',
  },
  media: [
    {
      src: xraySign,
      width: 800,
      height: 600,
      video: xraySignVideo,
      alt: {
        it: 'La luce “Pericolo radiazioni” che lampeggia sopra la porta',
        en: 'The “Radiation hazard” light flashing above the door',
      },
    },
    {
      src: xrayRoom,
      width: 800,
      height: 747,
      alt: {
        it: 'L’armadio schermato della macchina a raggi X',
        en: 'The shielded cabinet of the X-ray machine',
      },
    },
  ],
} satisfies WorkItem
