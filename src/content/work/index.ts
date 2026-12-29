import type { WorkGroup, WorkItem } from '../types'
import { workGroups } from './groups'
import { homeWork } from './home'

// Every file in ./items is one piece of work and is picked up on its own:
// adding one means adding a file, with no list to update.
const modules = import.meta.glob<{ default: WorkItem }>('./items/*.ts', { eager: true })

const items = Object.entries(modules).map(([path, m]) => ({
  id: path.replace(/^.*\/|\.ts$/g, ''),
  ...m.default,
}))

const known = new Set(workGroups.map((g) => g.id))
const stray = items.find((item) => !known.has(item.group))
// Better a failed build than a piece of work that silently never shows up.
if (stray) throw new Error(`work item "${stray.id}": unknown group "${stray.group}"`)

export const workByGroup: (WorkGroup & { items: (WorkItem & { id: string })[] })[] = workGroups
  .map((group) => ({
    ...group,
    items: items.filter((i) => i.group === group.id).sort((a, b) => a.order - b.order),
  }))
  .filter((group) => group.items.length > 0)

export const featuredWork = homeWork.map(({ id, caption }) => {
  const photo = items.find((item) => item.id === id)?.media?.[0]
  if (!photo) throw new Error(`home page work "${id}": no such item, or it has no media`)
  return { id, caption, photo }
})
