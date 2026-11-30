import { useMemo } from 'react'
import books from 'virtual:goodreads-books'
import SectionHeader from './SectionHeader'

export interface GoodreadsBook {
  title: string
  author: string
  cover: string
  link: string
  rating: number
}

export default function Reading() {
  const parsedBooks = useMemo(() => books as GoodreadsBook[], [])

  return (
    <section id="reading">
      <SectionHeader title="Currently Reading" sectionId="reading" />
      <div className="reading-scroll">
        {parsedBooks.length === 0 && (
          <p className="writing-empty">Failed to load books.</p>
        )}
        {parsedBooks.map((book) => (
          <a
            key={book.link}
            href={book.link}
            target="_blank"
            rel="noopener noreferrer"
            className="reading-card"
          >
            {book.cover && (
              <img
                src={book.cover}
                alt={book.title}
                className="reading-card-cover"
                loading="lazy"
              />
            )}
            <div className="reading-card-body">
              <h3 className="reading-card-title">{book.title}</h3>
              <span className="reading-card-author">{book.author}</span>
              {book.rating > 0 && (
                <span className="reading-card-rating">★ {book.rating}</span>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
