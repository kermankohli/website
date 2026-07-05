import { useMemo } from 'react'
import posts from 'virtual:substack-posts'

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

  return (
    <section id="writing">
      <h2>Writing</h2>
      <div className="writing-scroll">
        {parsedPosts.length === 0 && (
          <p className="writing-empty">Failed to load posts.</p>
        )}
        {parsedPosts.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="writing-card writing-card-text"
          >
            <div className="writing-card-body">
              <span className="writing-card-date">
                {formatDate(post.date)} · {post.wordcount.toLocaleString()} words
              </span>
              <h3 className="writing-card-title">{post.title}</h3>
              {post.subtitle && post.subtitle.trim() && (
                <p className="writing-card-subtitle">{post.subtitle.trim()}</p>
              )}
              {post.excerpt && post.excerpt.trim() && (
                <p className="writing-card-excerpt">{post.excerpt.trim()}</p>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
