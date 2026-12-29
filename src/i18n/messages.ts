// UI copy that belongs to no single piece of content: navigation, labels,
// page headings, meta descriptions. The content itself (the mission, logbook
// notes, work items) lives in src/content, one file per subject.

export type Lang = 'it' | 'en'

/** A text in both languages. Forgetting one fails `npm run type-check`. */
export type Localized<T = string> = Record<Lang, T>

const it = {
  brand: 'Il pallone di Andrea Galliani',
  skipToContent: 'Vai al contenuto',
  navHome: 'Home',
  navMilestones: 'Le tappe',
  navLogbook: 'Diario',
  navWork: 'Lavori',
  switchLang: 'English',

  milestonesClosed: (n: number) =>
    n === 0 ? 'Nessuna tappa chiusa, per ora' : n === 1 ? 'Una tappa chiusa' : `${n} tappe chiuse`,
  nextStep: 'Il prossimo passo',
  nextStepDone: 'È chiuso quando',
  decisions: 'Già deciso',
  intentions: 'Cosa viene dopo',
  intentionsLead: 'Sono intenzioni: le rivedo un passo alla volta.',

  logbookTitle: 'Diario di bordo',
  logbookLead: 'A ogni tappa scrivo cosa ho scelto, i numeri veri e cosa non mi torna.',
  logbookLatest: 'Dal diario',
  logbookAll: 'Leggi tutto il diario',
  logbookEmpty: 'Il diario è ancora vuoto.',
  noteChoice: 'Scelta',
  noteNumber: 'Numero',
  noteOpen: 'Da capire',
  entryBack: 'Torna al diario',
  entryMore: 'Continua a leggere',
  entryNotFound: 'Pagina del diario non trovata',
  entryNotFoundLead: 'La pagina che cerchi non esiste o è stata spostata.',

  workTitle: 'Cosa ho costruito prima del pallone',
  workLead:
    'Chip, strumenti di misura, prototipi e software. Il filo è sempre lo stesso: elettronica e tecnologia al servizio delle persone.',
  workTeaser:
    'Di mestiere progetto chip. Ho costruito anche sistemi di misura, sensori e prototipi finiti su bici da corsa.',
  workTeaserLink: 'Guarda i lavori',

  about:
    'Sono Andrea. Progetto chip analogici, ho un Ph.D. in Microelettronica e non andrò mai nello spazio. Forse però può andarci una mia estensione.',
  helpTitle: 'Mi dai una mano?',
  helpLead:
    'Se hai già lanciato un pallone, conosci un fornitore o hai un campo in pianura padana, scrivimi.',
  helpButton: 'Scrivimi su LinkedIn',

  notFoundTitle: 'Qui non c’è niente',
  notFoundLead: 'La pagina che cerchi non esiste o è stata spostata.',

  consentText:
    'Uso Google Analytics e Microsoft Clarity per capire come viene letto il sito. Nessun dato viene usato per pubblicità.',
  consentAccept: 'Accetta',
  consentReject: 'Rifiuta',

  feedTitle: 'Diario di bordo di Andrea Galliani',
  seoHomeDesc:
    'Voglio mandare un pallone oltre i 35.000 metri con una scatola costruita da me, e poi ritrovarla. Il progetto in pubblico, tappa per tappa, di Andrea Galliani.',
  seoLogbookDesc:
    'Il diario del pallone stratosferico di Andrea Galliani: a ogni tappa la scelta fatta, i numeri veri e cosa resta da capire.',
  seoWorkDesc:
    'I lavori di Andrea Galliani: chip a 28 nanometri, sistemi di misura, sensori, prototipi e software.',
}

export type Messages = typeof it

const en: Messages = {
  brand: 'Andrea Galliani’s balloon',
  skipToContent: 'Skip to content',
  navHome: 'Home',
  navMilestones: 'Milestones',
  navLogbook: 'Logbook',
  navWork: 'Work',
  switchLang: 'Italiano',

  milestonesClosed: (n) =>
    n === 0 ? 'No milestones closed yet' : n === 1 ? 'One milestone closed' : `${n} milestones closed`,
  nextStep: 'The next step',
  nextStepDone: 'Closed when',
  decisions: 'Decided',
  intentions: 'What comes after',
  intentionsLead: 'These are intentions: I review them one step at a time.',

  logbookTitle: 'Logbook',
  logbookLead:
    'At every milestone I write down what I chose, the real numbers and what doesn’t add up yet.',
  logbookLatest: 'From the logbook',
  logbookAll: 'Read the whole logbook',
  logbookEmpty: 'The logbook is still empty.',
  noteChoice: 'Choice',
  noteNumber: 'Number',
  noteOpen: 'Open',
  entryBack: 'Back to the logbook',
  entryMore: 'Keep reading',
  entryNotFound: 'Logbook page not found',
  entryNotFoundLead: 'The page you are looking for does not exist or has moved.',

  workTitle: 'What I built before the balloon',
  workLead:
    'Chips, measurement systems, prototypes and software. The common thread is always the same: electronics and technology at the service of people.',
  workTeaser:
    'I design chips for a living. I have also built measurement systems, sensors and prototypes that ended up on racing bikes.',
  workTeaserLink: 'See the work',

  about:
    'I’m Andrea. I design analog chips, I have a Ph.D. in Microelectronics and I will never go to space. But maybe an extension of me can.',
  helpTitle: 'Can you help?',
  helpLead:
    'If you have launched a balloon before, know a supplier or have a field in the Po Valley, write to me.',
  helpButton: 'Message me on LinkedIn',

  notFoundTitle: 'There is nothing here',
  notFoundLead: 'The page you are looking for does not exist or has moved.',

  consentText:
    'I use Google Analytics and Microsoft Clarity to understand how the site is read. No data is used for advertising.',
  consentAccept: 'Accept',
  consentReject: 'Reject',

  feedTitle: 'Andrea Galliani’s logbook',
  seoHomeDesc:
    'I want to send a balloon above 35,000 metres carrying a box I built myself, and then find it again. Andrea Galliani’s project, in public, milestone by milestone.',
  seoLogbookDesc:
    'The logbook of Andrea Galliani’s stratospheric balloon: at every milestone the choice made, the real numbers and what is still open.',
  seoWorkDesc:
    'Andrea Galliani’s work: 28-nanometre chips, measurement systems, sensors, prototypes and software.',
}

export const messages: Record<Lang, Messages> = { it, en }
