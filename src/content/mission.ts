import type { Localized } from '../i18n/messages'

// Everything the site says about the balloon mission, in this one file. When the
// mission moves on, this is the only file to edit.
//
// The facts are owned by `stato-missione.md` in the "hab" project; there is no
// automatic sync, they are copied here by hand. Publish a figure only if it is
// in that file or in a published logbook entry. No launch dates.

/** The opening of the home page. `wish` + `goal` read as one sentence. */
export const opening: Record<'wish' | 'goal' | 'text' | 'drawingAlt', Localized> = {
  wish: { it: 'Voglio mandare un pallone oltre i', en: 'I want to send a balloon above' },
  goal: { it: '35.000 metri', en: '35,000 metres' },
  text: {
    it: 'Sono Andrea Galliani e di mestiere progetto chip. Al pallone voglio appendere una scatola con videocamera e sensori fatta da me, e ritrovarla dopo il volo. Per ora non ho costruito niente di tutto questo.',
    en: 'I’m Andrea Galliani and I design chips for a living. I want to hang a box I built myself, with a camera and sensors, under the balloon and find it again after the flight. So far I haven’t built any of it.',
  },
  drawingAlt: {
    it: 'Disegno di un pallone stratosferico con paracadute e scatola degli strumenti',
    en: 'Drawing of a stratospheric balloon with a parachute and an instrument box',
  },
}

/** The one thing to do now. */
export const now: Record<'title' | 'text', Localized> = {
  title: { it: 'Adesso: la scatola di prova', en: 'Now: the test box' },
  text: {
    it: 'La costruisco con le schede ESP32-S3 che ho già. Deve registrare posizione, foto e temperatura su una scheda SD. La affido a qualcuno per 4 ore, poi provo a ricostruire il percorso.',
    en: 'I’m building it with the ESP32-S3 boards I already have. It has to log position, photos and temperature to an SD card. I hand it to someone for 4 hours, then try to reconstruct the route.',
  },
}

/** What may come after, in order. Intentions, not promises: one line each. */
export const later: Localized[] = [
  { it: 'Scatola completa', en: 'Complete box' },
  {
    it: 'Domanda all’ENAC, assicurazione e terreno',
    en: 'Application to ENAC (the Italian aviation authority), insurance and a launch field',
  },
  { it: 'Primo volo, con un pallone da 600 grammi', en: 'First flight, with a 600-gram balloon' },
  {
    it: 'Oltre i 35.000 metri, se recupero la prima scatola',
    en: 'Above 35,000 metres, if I get the first box back',
  },
]

/** The flight drawing. Four captions, one per point of the curve. */
export const flight: { title: Localized; drawingAlt: Localized; steps: Localized[] } = {
  title: { it: 'Come va un volo', en: 'How a flight goes' },
  drawingAlt: {
    it: 'Profilo del volo: salita lenta, scoppio nel punto più alto, discesa con il paracadute, recupero a terra',
    en: 'Flight profile: slow climb, burst at the highest point, descent by parachute, recovery on the ground',
  },
  steps: [
    { it: 'Sale con l’elio', en: 'Helium takes it up' },
    { it: 'A 11 km trova −56\u00a0°C', en: 'At 11 km it meets −56\u00a0°C' },
    { it: 'In cima il pallone scoppia, come previsto', en: 'At the top the balloon bursts, as planned' },
    {
      it: 'La scatola scende col paracadute e vado a cercarla',
      en: 'The box comes down by parachute and I go looking for it',
    },
  ],
}
