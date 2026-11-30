import { useMemo } from 'react'
import photos from 'virtual:flickr-photos'
import SectionHeader from './SectionHeader'

export interface FlickrPhoto {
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

function formatDate(iso: string) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function Photos() {
  const parsedPhotos = useMemo(() => photos as FlickrPhoto[], [])

  return (
    <section id="photos">
      <SectionHeader title="Photos" sectionId="photos" />
      <div className="photo-scroll">
        {parsedPhotos.length === 0 && (
          <p className="writing-empty">Failed to load photos.</p>
        )}
        {parsedPhotos.map((photo) => (
          <a
            key={photo.id}
            href={photo.flickr_url}
            target="_blank"
            rel="noopener noreferrer"
            className="photo-card"
          >
            {photo.url_m && (
              <img
                src={photo.url_l || photo.url_m}
                alt={photo.title}
                className="photo-card-img"
                loading="lazy"
              />
            )}
            <div className="photo-card-body">
              <span className="photo-card-date">
                {formatDate(photo.date_taken)}{photo.views ? ` · ${photo.views} views` : ''}
              </span>
              <h3 className="photo-card-title">{photo.title || 'Untitled'}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
