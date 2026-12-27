import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { firstFilm, normalizePhoto } from './media'
import { seedStore } from './seed'
import {
  CATEGORIES,
  LEGACY_CATEGORIES,
  type Category,
  type Inquiry,
  type Localized,
  type NewsPost,
  type Project,
  type Settings,
  type Store,
  type TeamMember,
} from './types'

const DATA_DIR = path.join(process.cwd(), 'data')
const STORE_PATH = path.join(DATA_DIR, 'store.json')

let queue: Promise<unknown> = Promise.resolve()

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn)
  queue = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

function asLocalized(value: unknown, fallback: Localized): Localized {
  if (value && typeof value === 'object' && 'en' in value) {
    const record = value as Localized
    return { en: record.en || fallback.en, am: record.am || fallback.am }
  }
  if (typeof value === 'string' && value.trim()) {
    return { en: value, am: fallback.am }
  }
  return fallback
}

function normalizeCategory(value: string): Category {
  if ((CATEGORIES as readonly string[]).includes(value)) return value as Category
  return LEGACY_CATEGORIES[value] ?? 'Short Films'
}

function normalizeSettings(settings: Partial<Settings> | undefined): Settings {
  const seed = seedStore.settings
  return {
    email: settings?.email || seed.email,
    phone: settings?.phone || seed.phone,
    address: settings?.address || seed.address,
    instagram: settings?.instagram ?? seed.instagram,
    youtube: settings?.youtube ?? seed.youtube,
    telegram: settings?.telegram ?? seed.telegram,
    about: asLocalized(settings?.about, seed.about),
    vision: asLocalized(settings?.vision, seed.vision),
    mission: asLocalized(settings?.mission, seed.mission),
    values: asLocalized(settings?.values, seed.values),
    stats: settings?.stats?.length ? settings.stats : seed.stats,
  }
}

function migrateProject(project: Project): Project {
  const seed = seedStore.projects.find((item) => item.id === project.id)
  const leftover = ['Amber Pour', 'Night Glass', 'Quiet Face', 'White Step', 'Heat & Crumb', 'Soft Clinic', 'Low End', 'Table Light']
  const useSeedCopy = seed && leftover.includes(project.title)
  return {
    ...project,
    slug: useSeedCopy ? seed.slug : project.slug,
    title: useSeedCopy ? seed.title : project.title,
    client: useSeedCopy ? seed.client : project.client,
    summary: useSeedCopy ? seed.summary : project.summary,
    description: useSeedCopy ? seed.description : project.description,
    category: normalizeCategory(project.category),
    photos: withFeaturedFilm(
      {
        ...project,
        title: useSeedCopy ? seed.title : project.title,
      },
      (project.photos ?? []).map(normalizePhoto),
    ),
    film: project.film || firstFilm({ ...project, photos: (project.photos ?? []).map(normalizePhoto) }),
  }
}

function withFeaturedFilm(project: Pick<Project, 'id' | 'title' | 'film'>, photos: Project['photos']) {
  if (!project.film || photos.some((photo) => photo.src === project.film)) return photos
  return [
    {
      id: `film-${project.id}`,
      src: project.film,
      alt: `${project.title} film`,
      kind: 'video' as const,
    },
    ...photos,
  ]
}

function normalizeStore(store: Partial<Store>): Store {
  return {
    settings: normalizeSettings(store.settings),
    inquiries: (store.inquiries ?? []).map((inquiry) => ({
      ...inquiry,
      organization: inquiry.organization ?? '',
    })),
    projects: (store.projects ?? []).map(migrateProject),
    news: store.news?.length ? store.news : seedStore.news,
    team: store.team?.length ? store.team : seedStore.team,
  }
}

async function readStore(): Promise<Store> {
  try {
    const raw = await readFile(STORE_PATH, 'utf8')
    const parsed = JSON.parse(raw) as Store
    const next = normalizeStore(parsed)
    if (JSON.stringify(parsed) !== JSON.stringify(next)) {
      await writeStore(next)
    }
    return next
  } catch {
    await mkdir(DATA_DIR, { recursive: true })
    await writeFile(STORE_PATH, JSON.stringify(seedStore, null, 2))
    return structuredClone(seedStore)
  }
}

async function writeStore(store: Store) {
  await mkdir(DATA_DIR, { recursive: true })
  await writeFile(STORE_PATH, JSON.stringify(store, null, 2))
}

export async function getStore() {
  return readStore()
}

export async function getSettings() {
  return (await readStore()).settings
}

export async function getPublishedProjects() {
  const store = await readStore()
  return store.projects
    .filter((project) => project.published)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.year.localeCompare(a.year))
}

export async function getProjectBySlug(slug: string) {
  const store = await readStore()
  return store.projects.find((project) => project.slug === slug && project.published) ?? null
}

export async function getAllProjects() {
  return (await readStore()).projects
}

export async function getProjectById(id: string) {
  return (await readStore()).projects.find((project) => project.id === id) ?? null
}

export async function saveProject(project: Project) {
  return withLock(async () => {
    const store = await readStore()
    const index = store.projects.findIndex((item) => item.id === project.id)
    if (index === -1) store.projects.unshift(project)
    else store.projects[index] = project
    await writeStore(store)
    return project
  })
}

export async function deleteProject(id: string) {
  return withLock(async () => {
    const store = await readStore()
    store.projects = store.projects.filter((project) => project.id !== id)
    await writeStore(store)
  })
}

export async function addInquiry(inquiry: Inquiry) {
  return withLock(async () => {
    const store = await readStore()
    store.inquiries.unshift(inquiry)
    await writeStore(store)
    return inquiry
  })
}

export async function updateInquiry(id: string, status: Inquiry['status']) {
  return withLock(async () => {
    const store = await readStore()
    const inquiry = store.inquiries.find((item) => item.id === id)
    if (!inquiry) return null
    inquiry.status = status
    await writeStore(store)
    return inquiry
  })
}

export async function deleteInquiry(id: string) {
  return withLock(async () => {
    const store = await readStore()
    store.inquiries = store.inquiries.filter((item) => item.id !== id)
    await writeStore(store)
  })
}

export async function saveSettings(settings: Settings) {
  return withLock(async () => {
    const store = await readStore()
    store.settings = settings
    await writeStore(store)
    return settings
  })
}

export async function getPublishedNews() {
  return (await readStore()).news
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function getNewsBySlug(slug: string) {
  return (await readStore()).news.find((post) => post.slug === slug && post.published) ?? null
}

export async function getAllNews() {
  return (await readStore()).news
}

export async function getNewsById(id: string) {
  return (await readStore()).news.find((post) => post.id === id) ?? null
}

export async function saveNews(post: NewsPost) {
  return withLock(async () => {
    const store = await readStore()
    const index = store.news.findIndex((item) => item.id === post.id)
    if (index === -1) store.news.unshift(post)
    else store.news[index] = post
    await writeStore(store)
    return post
  })
}

export async function deleteNews(id: string) {
  return withLock(async () => {
    const store = await readStore()
    store.news = store.news.filter((post) => post.id !== id)
    await writeStore(store)
  })
}

export async function getPublishedTeam() {
  return (await readStore()).team.filter((member) => member.published)
}

export async function getAllTeam() {
  return (await readStore()).team
}

export async function getTeamById(id: string) {
  return (await readStore()).team.find((member) => member.id === id) ?? null
}

export async function saveTeamMember(member: TeamMember) {
  return withLock(async () => {
    const store = await readStore()
    const index = store.team.findIndex((item) => item.id === member.id)
    if (index === -1) store.team.push(member)
    else store.team[index] = member
    await writeStore(store)
    return member
  })
}

export async function deleteTeamMember(id: string) {
  return withLock(async () => {
    const store = await readStore()
    store.team = store.team.filter((member) => member.id !== id)
    await writeStore(store)
  })
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 60)
}
