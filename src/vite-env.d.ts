/// <reference types="vite/client" }

declare module 'virtual:substack-posts' {
  interface SubstackPost {
    title: string
    subtitle: string
    cover_image: string
    url: string
    date: string
    wordcount: number
    excerpt: string
  }
  const posts: SubstackPost[]
  export default posts
}

declare module 'virtual:flickr-photos' {
  interface FlickrPhoto {
    id: string
    title: string
    description: string
    url_m: string
    url_l: string
    date_taken: string
    views: string
    tags: string
    flickr_url: string
  }
  const photos: FlickrPhoto[]
  export default photos
}

declare module 'virtual:goodreads-books' {
  interface GoodreadsBook {
    title: string
    author: string
    cover: string
    link: string
    rating: number
  }
  const books: GoodreadsBook[]
  export default books
}

declare module 'virtual:github-contributions' {
  interface ContributionDay {
    date: string
    level: number
    count: number
  }
  interface QuarterData {
    key: string
    label: string
    count: number
    year: number
    quarter: number
  }
  interface YearData {
    year: number
    count: number
  }
  interface ContributionData {
    days: ContributionDay[]
    total: number
    quarters: QuarterData[]
    years: YearData[]
  }
  const data: ContributionData
  export default data
}
