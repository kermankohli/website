import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Fetches Substack posts at build time so they're baked into the bundle.
// No CORS issues since the fetch runs server-side during `vite build` / `vite dev`.
function substackPlugin(): Plugin {
  // Substack removed the `offset` param from the archive endpoint (400s on it now).
  const SUBSTACK_URL = 'https://kermankohli.substack.com/api/v1/archive?sort=new&limit=20'
  const virtualId = 'virtual:substack-posts'

  let posts: any[] = []

  async function fetchPosts() {
    try {
      const res = await fetch(SUBSTACK_URL)
      // The archive endpoint now wraps results in { posts: [...] }.
      const body = await res.json() as any
      const raw: any[] = Array.isArray(body) ? body : (body.posts ?? [])
      posts = raw.map((p) => ({
        title: p.title,
        subtitle: p.subtitle ?? '',
        cover_image: p.cover_image ?? '',
        url: p.canonical_url,
        date: p.post_date,
        wordcount: p.wordcount ?? 0,
        excerpt: p.truncated_body_text ?? '',
      }))
      console.log(`[substack] Fetched ${posts.length} posts`)
    } catch (e) {
      console.error('[substack] Failed to fetch posts:', e)
      posts = []
    }
  }

  return {
    name: 'substack-posts',
    resolveId(id) {
      if (id === virtualId) return virtualId
    },
    async load(id) {
      if (id === virtualId) {
        if (posts.length === 0) await fetchPosts()
        return `export default ${JSON.stringify(posts)}`
      }
    },
    configureServer() {
      fetchPosts()
    },
  }
}

// Fetches Flickr public photos at build time.
// Uses the public photos feed — flickr.people.getPublicPhotos on the REST API
// now returns 502, but the feed endpoint still works and needs no API key.
function flickrPlugin(): Plugin {
  const FLICKR_USER_ID = '149121560@N02'
  const virtualId = 'virtual:flickr-photos'

  let photos: any[] = []

  async function fetchPhotos() {
    try {
      const url = `https://www.flickr.com/services/feeds/photos_public.gne` +
        `?id=${FLICKR_USER_ID}&format=json&nojsoncallback=1`
      const res = await fetch(url)
      const data = await res.json() as any
      photos = (data.items ?? []).map((p: any) => {
        const id = (p.link ?? '').match(/\/photos\/[\w@-]+\/(\d+)\/?$/)?.[1] ?? ''
        const mediaM: string = p.media?.m ?? ''
        // Derive the large (1024px) size from the medium URL — the feed only exposes _m.
        const urlL = mediaM.replace(/_m\.jpg$/, '_b.jpg')
        return {
          id,
          title: p.title ?? '',
          description: '',
          url_m: mediaM,
          url_l: urlL,
          date_taken: p.date_taken ?? '',
          views: '',
          tags: p.tags ?? '',
          flickr_url: p.link ?? `https://www.flickr.com/photos/${FLICKR_USER_ID}/${id}`,
        }
      })
      console.log(`[flickr] Fetched ${photos.length} photos`)
    } catch (e) {
      console.error('[flickr] Failed to fetch photos:', e)
      photos = []
    }
  }

  return {
    name: 'flickr-photos',
    resolveId(id) {
      if (id === virtualId) return virtualId
    },
    async load(id) {
      if (id === virtualId) {
        if (photos.length === 0) await fetchPhotos()
        return `export default ${JSON.stringify(photos)}`
      }
    },
    configureServer() {
      fetchPhotos()
    },
  }
}

// Fetches GitHub contribution graph at build time.
// Scrapes the public profile contributions page — no API key needed.
function githubPlugin(): Plugin {
  const GITHUB_USER = 'kermankohli'
  const virtualId = 'virtual:github-contributions'

  let data: { days: any[]; total: number; quarters: any[]; years: any[] } = { days: [], total: 0, quarters: [], years: [] }

  async function fetchYear(year: number): Promise<{ days: any[]; total: number }> {
    const url = `https://github.com/users/${GITHUB_USER}/contributions?from=${year}-01-01+00:00:00&to=${year}-12-31+00:00:00`
    const res = await fetch(url)
    const html = await res.text()

    const tdMatches = [...html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*/g)]
    const tooltipMatches = [...html.matchAll(/tool-tip[^>]*class="sr-only[^"]*"[^>]*>([^<]+)<\/tool-tip>/g)]

    const countByIx: Record<number, number> = {}
    for (const m of tooltipMatches) {
      const text = m[1]
      const countMatch = text.match(/(\d+) contributions?/)
      const count = countMatch ? parseInt(countMatch[1], 10) : 0
      const forMatch = m[0].match(/for="contribution-day-component-\d+-(\d+)"/)
      if (forMatch) {
        countByIx[parseInt(forMatch[1], 10)] = count
      }
    }

    const days: any[] = []
    let yearTotal = 0
    for (const m of tdMatches) {
      const td = m[0]
      const dateMatch = td.match(/data-date="([^"]+)"/)
      const levelMatch = td.match(/data-level="([0-9]+)"/)
      const ixMatch = td.match(/data-ix="([0-9]+)"/)
      if (dateMatch && levelMatch) {
        const ix = ixMatch ? parseInt(ixMatch[1], 10) : 0
        const count = countByIx[ix] ?? 0
        days.push({ date: dateMatch[1], level: parseInt(levelMatch[1], 10), count })
        yearTotal += count
      }
    }

    return { days, total: yearTotal }
  }

  async function fetchContributions() {
    try {
      const currentYear = new Date().getFullYear()
      // Account was created mid-2012; the contributions API serves data back that far.
      const firstYear = 2012
      const yearsToFetch = []
      for (let y = firstYear; y <= currentYear; y++) yearsToFetch.push(y)

      const results = await Promise.all(yearsToFetch.map(fetchYear))

      const allDays: any[] = []
      let total = 0
      const yearTotals: any[] = []

      for (let i = 0; i < results.length; i++) {
        allDays.push(...results[i].days)
        total += results[i].total
        yearTotals.push({ year: yearsToFetch[i], count: results[i].total })
      }

      // Aggregate by quarter
      const quarterMap: Record<string, { key: string; label: string; count: number; year: number; quarter: number }> = {}
      for (const d of allDays) {
        const date = new Date(d.date)
        const year = date.getFullYear()
        const quarter = Math.floor(date.getMonth() / 3) + 1
        const key = `${year}-Q${quarter}`
        const label = `${quarter}Q${String(year).slice(2)}`
        if (!quarterMap[key]) {
          quarterMap[key] = { key, label, count: 0, year, quarter }
        }
        quarterMap[key].count += d.count
      }
      const quarters = Object.values(quarterMap).sort((a, b) => a.key.localeCompare(b.key))

      data = { days: allDays, total, quarters, years: yearTotals }
      console.log(`[github] Fetched ${allDays.length} days, ${quarters.length} quarters, ${yearTotals.length} years, ${total} total contributions`)
    } catch (e) {
      console.error('[github] Failed to fetch contributions:', e)
      data = { days: [], total: 0, quarters: [], years: [] }
    }
  }

  return {
    name: 'github-contributions',
    resolveId(id) {
      if (id === virtualId) return virtualId
    },
    async load(id) {
      if (id === virtualId) {
        if (data.days.length === 0) await fetchContributions()
        return `export default ${JSON.stringify(data)}`
      }
    },
    configureServer() {
      fetchContributions()
    },
  }
}

// Fetches currently-reading books from PirateReads API at build time.
function goodreadsPlugin(): Plugin {
  const GOODREADS_USER_ID = '68296588'
  const virtualId = 'virtual:goodreads-books'

  let books: any[] = []

  async function fetchBooks() {
    try {
      const res = await fetch(`https://api.piratereads.com/${GOODREADS_USER_ID}/currently-reading`)
      const data = await res.json() as any
      books = (data.books ?? []).map((b: any) => ({
        title: b.book_title,
        author: b.book_author,
        cover: b.book_cover_medium ?? '',
        link: b.book_link ?? '',
        rating: b.avg_rating ?? 0,
      }))
      console.log(`[goodreads] Fetched ${books.length} currently-reading books`)
    } catch (e) {
      console.error('[goodreads] Failed to fetch books:', e)
      books = []
    }
  }

  return {
    name: 'goodreads-books',
    resolveId(id) {
      if (id === virtualId) return virtualId
    },
    async load(id) {
      if (id === virtualId) {
        if (books.length === 0) await fetchBooks()
        return `export default ${JSON.stringify(books)}`
      }
    },
    configureServer() {
      fetchBooks()
    },
  }
}

export default defineConfig({
  plugins: [react(), substackPlugin(), flickrPlugin(), githubPlugin(), goodreadsPlugin()],
})
