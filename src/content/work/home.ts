import type { Localized } from '../../i18n/messages'

/** The pieces of work shown on the home page, in order: the id of a file in
 *  ./items that has `media`, and a caption. The first is shown large. */
export const homeWork: { id: string; caption: Localized }[] = [
  { id: 'falaphel', caption: { it: 'Falaphel, circuiti a 28 nanometri', en: 'Falaphel, 28-nanometre circuits' } },
  { id: 'falaphel3-daq', caption: { it: 'Banco di misura di Falaphel-3', en: 'Falaphel-3 test bench' } },
  { id: 'xray-irradiation', caption: { it: 'Prove ai raggi X, INFN di Padova', en: 'X-ray tests, INFN Padova' } },
  { id: 'wire-bonding', caption: { it: 'Dal chip alla scheda', en: 'From chip to board' } },
  {
    id: 'bosch-challenge',
    caption: {
      it: 'Making Sensor Tec! di Bosch Sensortec, vinta in squadra',
      en: 'Bosch Sensortec’s Making Sensor Tec!, won as a team',
    },
  },
]
