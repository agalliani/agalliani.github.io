import type { Localized } from '../i18n/messages'

// What each logbook entry leaves open, as a full sentence, keyed by the entry's Italian slug (the
// file name in src/content/blog). It lives here and not in the entry's JSON
// because that file is overwritten by `sync-blog`. Optional: an entry without
// one shows only its date and title.

export const openQuestions: Record<string, Localized> = {
  'piu-in-alto-possibile-meno-grane-burocratiche': {
    it: 'Devo ancora verificare se i dati dichiarati dal produttore del pallone tornano.',
    en: 'I still have to check whether the balloon manufacturer’s figures hold up.',
  },
  'come-si-lancia-un-pallone-in-stratosfera': {
    it: 'Devo ancora capire su quali frequenze mandare i dati a terra.',
    en: 'I still have to work out which frequencies to use to send data to the ground.',
  },
  'mandare-un-pezzo-di-me-in-stratosfera': {
    it: 'Non so ancora di preciso quanto mi costerà.',
    en: 'I don’t know yet exactly what it will cost me.',
  },
}
