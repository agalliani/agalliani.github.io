import type { Localized } from '../i18n/messages'

// What each logbook entry leaves open, keyed by the entry's Italian slug (the
// file name in src/content/blog). It lives here and not in the entry's JSON
// because that file is overwritten by `sync-blog`. Optional: an entry without
// one shows only its date and title.

export const openQuestions: Record<string, Localized> = {
  'piu-in-alto-possibile-meno-grane-burocratiche': {
    it: 'se i dati del produttore tornano',
    en: 'whether the manufacturer’s specs hold up',
  },
  'come-si-lancia-un-pallone-in-stratosfera': {
    it: 'su quali frequenze mandare i dati a terra',
    en: 'which frequencies to send data down on',
  },
  'mandare-un-pezzo-di-me-in-stratosfera': {
    it: 'quanto costerà',
    en: 'what it will cost',
  },
}
