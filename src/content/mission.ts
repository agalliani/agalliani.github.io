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
    it: 'Sono Andrea Galliani e di mestiere progetto chip. Penso che nello spazio non potrò andarci di persona, ma forse può arrivarci vicino qualcosa fatto con le mie mani, cioè una scatola con videocamera e sensori appesa a un pallone. Per ora non ho ancora costruito nulla.',
    en: 'I’m Andrea Galliani and I design chips for a living. I don’t think I’ll ever get to space in person, but maybe something I made with my own hands can get close to it, namely a box with a camera and sensors hanging from a balloon. So far I haven’t built anything yet.',
  },
  drawingAlt: {
    it: 'Disegno di un pallone stratosferico con paracadute e scatola degli strumenti',
    en: 'Drawing of a stratospheric balloon with a parachute and an instrument box',
  },
}

/** The one thing to do now. */
export const now: Record<'title' | 'text', Localized> = {
  title: { it: 'Da dove comincio', en: 'Where I’m starting' },
  text: {
    it: 'Il difficile non è tanto lanciare la scatola quanto ritrovarla, quindi parto da una versione di prova fatta con le schede ESP32-S3 che ho già. La darò a qualcuno per 4 ore mentre registra posizione, foto e temperatura su una scheda SD, e poi vedrò se riesco a ricostruire il percorso.',
    en: 'The hard part isn’t so much launching the box as finding it again, so I’m starting with a test version made from the ESP32-S3 boards I already have. I’ll give it to someone for 4 hours while it logs position, photos and temperature to an SD card, and then I’ll see if I can reconstruct the route.',
  },
}

/** What may come after, in order. Intentions, not promises: one line each. */
export const later: Localized[] = [
  { it: 'Costruire la scatola completa', en: 'Build the complete box' },
  {
    it: 'Fare domanda all’ENAC, fare l’assicurazione e trovare un terreno da cui lanciare',
    en: 'Apply to ENAC (the Italian aviation authority), get insured and find a field to launch from',
  },
  { it: 'Fare un primo volo con un pallone da 600 grammi', en: 'Make a first flight with a 600-gram balloon' },
  {
    it: 'Se recupero la scatola, provare a superare i 35.000 metri',
    en: 'If I get the box back, try to go above 35,000 metres',
  },
]

/** The flight drawing. Four captions, one per point of the curve. */
export const flight: { title: Localized; drawingAlt: Localized; steps: Localized[] } = {
  title: { it: 'Come dovrebbe andare il volo', en: 'How the flight should go' },
  drawingAlt: {
    it: 'Profilo del volo: salita lenta, scoppio nel punto più alto, discesa con il paracadute, recupero a terra',
    en: 'Flight profile: slow climb, burst at the highest point, descent by parachute, recovery on the ground',
  },
  steps: [
    { it: 'L’elio fa salire il pallone con la scatola appesa sotto', en: 'Helium lifts the balloon with the box hanging below' },
    { it: 'A 11 km ci sono già −56\u00a0°C, e l’elettronica soffre il freddo', en: 'At 11 km it’s already −56\u00a0°C, and electronics don’t like the cold' },
    { it: 'Più sale più il pallone si gonfia, finché a un certo punto scoppia', en: 'The higher it goes the more the balloon swells, until at some point it bursts' },
    {
      it: 'La scatola scende col paracadute e io vado a cercarla',
      en: 'The box comes down by parachute and I go looking for it',
    },
  ],
}
