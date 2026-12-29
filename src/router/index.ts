import type { RouteComponent, RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { LANGS, MOVED, PAGE_IDS, entryPath, pagePath, type PageId } from '../i18n/routing'

// Route table only: vite-ssg owns router creation (memory history on the
// server, web history in the browser). Paths come from src/site/pages.json;
// this file only says which view draws which page. A page added there and
// forgotten here fails the type-check.

type View = RouteComponent | (() => Promise<unknown>)

const views: Record<PageId, View> = {
  home: HomeView,
  logbook: () => import('../views/LogbookView.vue'),
  work: () => import('../views/WorkView.vue'),
}

const pages = LANGS.flatMap((lang) =>
  PAGE_IDS.map((id) => ({
    path: pagePath(id, lang),
    name: `${id}-${lang}`,
    component: views[id],
    meta: { page: id },
  })),
) as RouteRecordRaw[]

const entries: RouteRecordRaw[] = LANGS.map((lang) => ({
  path: entryPath(':slug', lang),
  name: `entry-${lang}`,
  component: () => import('../views/LogEntryView.vue'),
}))

// vercel.json answers these with a 301 before the app is ever reached. They are
// repeated here for returning visitors, whose service worker can still open an
// old address without asking the server.
const moved: RouteRecordRaw[] = MOVED.map(({ from, to }) => ({
  path: from,
  redirect: (route) => to.replace(':slug', String(route.params.slug ?? '')),
}))

export const routes: RouteRecordRaw[] = [
  ...pages,
  ...entries,
  ...moved,
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]
