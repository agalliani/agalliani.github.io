import type { LogbookNote } from './types'

// The "choice / number / open" summary of each logbook entry, keyed by the
// entry's Italian slug (the file name in src/content/blog). It lives here and
// not in the entry's JSON because that file is overwritten by `sync-blog`.
// An entry without a note still works: the list shows its excerpt instead.

export const logbookNotes: Record<string, LogbookNote> = {
  'piu-in-alto-possibile-meno-grane-burocratiche': {
    topic: 'route',
    choice: { it: 'Primo volo con un pallone da 600 grammi', en: 'First flight with a 600-gram balloon' },
    number: { it: '24 km stimati, con 3 kg appesi sotto', en: '24 km estimated, with 3 kg hanging below' },
    open: { it: 'Se i dati del produttore tornano', en: 'Whether the manufacturer’s specs hold up' },
  },
  'come-si-lancia-un-pallone-in-stratosfera': {
    topic: 'goal',
    choice: { it: 'Elio, lattice e un paracadute già pronto', en: 'Helium, latex and an off-the-shelf parachute' },
    number: { it: '−56\u00a0°C tra 11 e 25 km', en: '−56\u00a0°C between 11 and 25 km' },
    open: { it: 'Su quali frequenze mandare i dati a terra', en: 'Which frequencies to send data down on' },
  },
  'mandare-un-pezzo-di-me-in-stratosfera': {
    topic: 'goal',
    choice: { it: 'Raccontare tutto in pubblico', en: 'Tell the whole story in public' },
    number: { it: 'Oltre 30.000 metri', en: 'Above 30,000 metres' },
    open: { it: 'Quanto costerà', en: 'What it will cost' },
  },
}
