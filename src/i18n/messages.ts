// UI copy that belongs to no single piece of content: navigation, labels,
// page headings, meta descriptions. The content itself (the mission, logbook
// notes, work items) lives in src/content, one file per subject.

export type Lang = 'it' | 'en'

/** A text in both languages. Forgetting one fails `npm run type-check`. */
export type Localized<T = string> = Record<Lang, T>

const it = {
  brand: 'Andrea Galliani',
  skipToContent: 'Vai al contenuto',
  navHome: 'Home',
  navLogbook: 'Diario',
  navWork: 'Lavori',
  navContact: 'Contatti',
  switchLang: 'English',

  later: 'Dopo',
  readLogbook: 'Leggi il diario',

  logbookTitle: 'Diario',
  logbookLead:
    'Qui racconto il progetto del pallone mentre prende forma, comprese le cose che non ho ancora capito.',
  logbookAll: 'Tutto il diario',
  logbookEmpty: 'Il diario è ancora vuoto.',
  entryBack: 'Torna al diario',
  entryMore: 'Continua a leggere',
  entryNotFound: 'Pagina del diario non trovata',
  entryNotFoundLead: 'La pagina che cerchi non esiste o è stata spostata.',

  workTitle: 'Lavori',
  workLead:
    'Quello che ho fatto finora, prima in università e poi in azienda, cercando di mettere l’elettronica al servizio delle persone.',
  workAll: 'Tutti i lavori',

  contactTitle: 'Contatti',
  contactLead:
    'Ho un Ph.D. in Microelettronica e progetto chip analogici, ma di palloni so ancora poco. Quindi se ne hai già lanciato uno, conosci un fornitore o hai un campo in pianura padana, scrivimi.',
  contactButton: 'Scrivimi su LinkedIn',

  consentTitle: 'Preferenze sui cookie',
  consentText:
    'Posso usare Google Analytics e Microsoft Clarity? Usano i cookie e registrano come ti muovi nel sito, così capisco cosa viene letto.',
  consentAccept: 'Accetta',
  consentRefuse: 'Rifiuta',

  notFoundTitle: 'Qui non c’è niente',
  notFoundLead: 'La pagina che cerchi non esiste o è stata spostata.',

  seoHomeTitle: 'Andrea Galliani: chip analogici e un pallone stratosferico',
  feedTitle: 'Diario del pallone stratosferico',
  seoHomeDesc:
    'Andrea Galliani progetta chip analogici e vuole mandare un pallone oltre i 35.000 metri. Qui trovi il diario del progetto e i suoi lavori.',
  seoLogbookDesc:
    'Il diario del pallone stratosferico di Andrea Galliani: come funziona un lancio, le regole ENAC, i calcoli su peso e quota.',
  seoWorkDesc:
    'I lavori di Andrea Galliani: chip a 28 nanometri, sistemi di misura, sensori, prototipi e software.',
}

export type Messages = typeof it

const en: Messages = {
  brand: 'Andrea Galliani',
  skipToContent: 'Skip to content',
  navHome: 'Home',
  navLogbook: 'Logbook',
  navWork: 'Work',
  navContact: 'Contact',
  switchLang: 'Italiano',

  later: 'Then',
  readLogbook: 'Read the logbook',

  logbookTitle: 'Logbook',
  logbookLead:
    'Here I write about the balloon project as it takes shape, including the things I haven’t figured out yet.',
  logbookAll: 'The whole logbook',
  logbookEmpty: 'The logbook is still empty.',
  entryBack: 'Back to the logbook',
  entryMore: 'Keep reading',
  entryNotFound: 'Logbook page not found',
  entryNotFoundLead: 'The page you are looking for does not exist or has moved.',

  workTitle: 'Work',
  workLead:
    'What I’ve done so far, first at university and then in industry, trying to put electronics at the service of people.',
  workAll: 'All the work',

  contactTitle: 'Contact',
  contactLead:
    'I have a Ph.D. in Microelectronics and I design analog chips, but I still know little about balloons. So if you’ve launched one before, know a supplier or have a field in the Po Valley, write to me.',
  contactButton: 'Message me on LinkedIn',

  consentTitle: 'Cookie preferences',
  consentText:
    'May I use Google Analytics and Microsoft Clarity? They use cookies and record how you move around the site, so I can see what gets read.',
  consentAccept: 'Accept',
  consentRefuse: 'Refuse',

  notFoundTitle: 'There is nothing here',
  notFoundLead: 'The page you are looking for does not exist or has moved.',

  seoHomeTitle: 'Andrea Galliani: analog chips and a stratospheric balloon',
  feedTitle: 'Stratospheric balloon logbook',
  seoHomeDesc:
    'Andrea Galliani designs analog chips and wants to send a balloon above 35,000 metres. Here you’ll find the project logbook and past work.',
  seoLogbookDesc:
    'The logbook of Andrea Galliani’s stratospheric balloon: how a launch works, the ENAC rules, the numbers on weight and altitude.',
  seoWorkDesc:
    'Andrea Galliani’s work: 28-nanometre chips, measurement systems, sensors, prototypes and software.',
}

export const messages: Record<Lang, Messages> = { it, en }
