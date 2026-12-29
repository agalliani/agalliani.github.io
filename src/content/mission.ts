import type { Localized } from '../i18n/messages'
import type { AltitudeBand, FlightStep, MissionTopic, NextStep } from './types'

// Everything the site says about the balloon mission, in this one file. When the
// mission moves on, this is the only file to edit.
//
// The facts are owned by `stato-missione.md` in the "hab" project; there is no
// automatic sync, they are copied here by hand. Publish a figure only if it is
// in that file or in a published logbook entry. No launch dates.

/** Milestones closed so far, i.e. built and verified. Deciding is not closing. */
export const milestonesClosed = 0

/** The one thing to do now: the most prominent block of the mission. */
export const nextStep: NextStep = {
  title: { it: 'Una scatola che ricorda dov’è stata', en: 'A box that remembers where it has been' },
  text: {
    it: 'La costruisco con le schede ESP32-S3 che ho già. Registra posizione, foto e temperatura su una scheda SD. La affido a qualcuno per 4 ore, poi provo a ricostruire il percorso.',
    en: 'I’m building it with the ESP32-S3 boards I already have. It logs position, photos and temperature to an SD card. I hand it to someone for 4 hours, then try to reconstruct the route.',
  },
  doneWhen: {
    it: 'percorso, foto e temperature si ricostruiscono dalla sola scheda SD.',
    en: 'route, photos and temperatures can be rebuilt from the SD card alone.',
  },
}

/** Decisions already taken, each one told in a logbook entry. */
export const decisions: MissionTopic[] = [
  {
    id: 'goal',
    title: { it: 'L’obiettivo', en: 'The goal' },
    text: {
      it: 'Oltre 35.000 metri, con un carico sotto i 4 kg, pallone escluso.',
      en: 'Above 35,000 metres, with a payload under 4 kg, balloon excluded.',
    },
  },
  {
    id: 'route',
    title: { it: 'La strada', en: 'The route' },
    text: {
      it: 'Voli di prova con palloni più piccoli, uno più in alto dell’altro. Il primo da 600 grammi.',
      en: 'Test flights with smaller balloons, each higher than the last. The first one weighs 600 grams.',
    },
  },
]

/** What may come after the next step, in order. Intentions, not promises. */
export const intentions: MissionTopic[] = [
  {
    id: 'payload',
    title: { it: 'La scatola completa', en: 'The complete box' },
    text: {
      it: 'Deve funzionare al freddo, resistere a una caduta e farsi ritrovare da lontano.',
      en: 'It has to work in the cold, survive a drop and be findable from a distance.',
    },
  },
  {
    id: 'paperwork',
    title: { it: 'Il volo sulla carta', en: 'The flight on paper' },
    text: {
      it: 'Domanda all’ENAC, assicurazione, un terreno da cui lanciare e una prova generale.',
      en: 'The application to ENAC, the Italian aviation authority, insurance, a field to launch from and a dress rehearsal.',
    },
  },
  {
    id: 'first-flight',
    title: { it: 'Il primo volo', en: 'The first flight' },
    text: {
      it: 'Con un pallone più piccolo, prima di puntare in alto.',
      en: 'With a smaller balloon, before aiming high.',
    },
  },
  {
    id: 'analysis',
    title: { it: 'Leggere i dati', en: 'Reading the data' },
    text: {
      it: 'Cosa ha funzionato, cosa no, e se vale la pena riprovare.',
      en: 'What worked, what didn’t, and whether it is worth trying again.',
    },
  },
  {
    id: 'summit',
    title: { it: 'Oltre i 35.000 metri', en: 'Above 35,000 metres' },
    text: {
      it: 'Solo se la prima scatola torna a casa.',
      en: 'Only if the first box makes it home.',
    },
  },
]

export const mission: Record<
  'goal' | 'promise' | 'summary' | 'action' | 'altitudeNow' | 'altitudeNowText' | 'drawingAlt',
  Localized
> = {
  goal: { it: '35.000 metri', en: '35,000 metres' },
  promise: {
    it: 'Voglio mandare lassù qualcosa fatto con le mie mani, e poi ritrovarlo.',
    en: 'I want to send something I built with my own hands up there, and then find it again.',
  },
  summary: {
    it: 'Un pallone, una scatola con videocamera e sensori: meno di 4 kg di carico, pallone escluso. Lo progetto in pubblico, errori compresi.',
    en: 'A balloon, a box with a camera and sensors: a payload under 4 kg, balloon excluded. I’m designing it in public, mistakes included.',
  },
  action: { it: 'Guarda a che punto siamo', en: 'See where we are' },
  /** Change these two when something actually leaves the ground. */
  altitudeNow: { it: '0 m', en: '0 m' },
  altitudeNowText: { it: 'Siamo ancora qui.', en: 'We are still here.' },
  drawingAlt: {
    it: 'Disegno di un pallone stratosferico con paracadute e scatola degli strumenti',
    en: 'Drawing of a stratospheric balloon with a parachute and an instrument box',
  },
}

/** From the top down, between the goal and the ground. */
export const altitudeBands: AltitudeBand[] = [
  {
    tone: 'high',
    altitude: { it: '24–30 km', en: '24–30 km' },
    title: { it: 'Il primo volo di prova', en: 'The first test flight' },
    text: {
      it: 'Con un pallone più piccolo, da 600 grammi. Il produttore promette 29-30 km; i miei primi conti, con una scatola da 3 kg, si fermavano intorno ai 24.',
      en: 'With a smaller, 600-gram balloon. The manufacturer promises 29–30 km; my first numbers, with a 3 kg box, stopped at around 24.',
    },
  },
  {
    tone: 'mid',
    altitude: { it: '11 km', en: '11 km' },
    title: { it: 'Qui il freddo arriva a −56\u00a0°C', en: 'Here the cold reaches −56\u00a0°C' },
    text: {
      it: 'E ci resta fino ai 25 km. Batterie ed elettronica devono continuare a funzionare mentre il pallone sale.',
      en: 'And it stays that way up to 25 km. Batteries and electronics have to keep working while the balloon climbs.',
    },
  },
  {
    tone: 'low',
    altitude: { it: '8,8 km', en: '8.8 km' },
    title: { it: 'La cima dell’Everest', en: 'The top of Everest' },
    text: {
      it: 'Da qui in su nessuno è più in piedi su qualcosa.',
      en: 'From here up, nobody is standing on anything.',
    },
  },
]

export const flight: { title: Localized; drawingAlt: Localized; steps: FlightStep[] } = {
  title: { it: 'Come va un volo', en: 'How a flight goes' },
  drawingAlt: {
    it: 'Profilo del volo: salita lenta, scoppio nel punto più alto, discesa con il paracadute, recupero a terra',
    en: 'Flight profile: slow climb, burst at the highest point, descent by parachute, recovery on the ground',
  },
  steps: [
    {
      title: { it: 'Si parte', en: 'Launch' },
      text: {
        it: 'Il pallone si riempie di elio e sale da solo, senza motore.',
        en: 'The balloon is filled with helium and rises on its own, with no engine.',
      },
    },
    {
      title: { it: 'Si allarga', en: 'It swells' },
      text: {
        it: 'Più sale, meno aria c’è intorno, più il lattice si tende.',
        en: 'The higher it goes, the thinner the air and the more the latex stretches.',
      },
    },
    {
      title: { it: 'Scoppia', en: 'It bursts' },
      text: {
        it: 'È previsto: è il punto più alto del viaggio.',
        en: 'That’s the plan: it is the highest point of the trip.',
      },
    },
    {
      title: { it: 'Si recupera', en: 'Recovery' },
      text: {
        it: 'Il paracadute frena la scatola e noi andiamo a cercarla.',
        en: 'A parachute slows the box down and we go looking for it.',
      },
    },
  ],
}
