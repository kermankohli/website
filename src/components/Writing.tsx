import { useMemo } from 'react'
import posts from 'virtual:substack-posts'
import SectionHeader from './SectionHeader'

export interface SubstackPost {
  title: string
  subtitle: string
  cover_image: string
  url: string
  date: string
  wordcount: number
  excerpt: string
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function Writing() {
  const parsedPosts = useMemo(() => posts as SubstackPost[], [])
  const visible = parsedPosts.slice(0, 3)

  return (
    <section id="writing">
      <SectionHeader title="Writing" sectionId="writing" />
      <div className="post-list">
        {parsedPosts.length === 0 && (
          <p className="writing-empty">Failed to load posts.</p>
        )}
        {visible.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="post-row"
          >
            <div className="post-row-main">
              <h3 className="post-row-title">{post.title}</h3>
              {(post.subtitle?.trim() || post.excerpt?.trim()) && (
                <p className="post-row-desc">{post.subtitle?.trim() || post.excerpt?.trim()}</p>
              )}
            </div>
            <div className="post-row-meta">
              <span className="post-row-date">{formatDate(post.date)}</span>
              {post.wordcount > 0 && (
                <span className="post-row-words">{Math.max(1, Math.round(post.wordcount / 250))} min</span>
              )}
            </div>
          </a>
        ))}
        <a
          href="https://kermankohli.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="post-more"
        >
          100+ more on Substack →
        </a>
      </div>
    </section>
  )
}
