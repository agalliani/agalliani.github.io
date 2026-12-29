import type { Localized } from '../../i18n/messages'

/** The pieces of work shown on the home page, in order: the id of a file in
 *  ./items that has `media`, and a caption. The first is shown large. */
export const homeWork: { id: string; caption: Localized }[] = [
  { id: 'falaphel', caption: { it: 'Falaphel, un chip a 28 nanometri', en: 'Falaphel, a 28-nanometre chip' } },
  { id: 'falaphel3-daq', caption: { it: 'Il banco di misura di Falaphel-3', en: 'The Falaphel-3 test bench' } },
  { id: 'xray-irradiation', caption: { it: 'Le prove ai raggi X all’INFN di Padova', en: 'The X-ray tests at INFN Padova' } },
  { id: 'wire-bonding', caption: { it: 'Le schede su cui va montato il chip', en: 'The boards the chip is mounted on' } },
  {
    id: 'bosch-challenge',
    caption: {
      it: 'La gara di Bosch Sensortec, vinta in squadra',
      en: 'The Bosch Sensortec competition, won as a team',
    },
  },
]
