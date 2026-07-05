import { PROFILE } from '../constants'

export default function About() {
  return (
    <section id="about">
      <small>{PROFILE.role}</small>
      <h1>{PROFILE.name}</h1>
      <p>
        {PROFILE.bio.map((part, i) => {
          if (typeof part === 'string') {
            return <span key={i}>{part}</span>
          }
          return (
            <a key={i} href={part.url} target="_blank" rel="noopener noreferrer">
              {part.text}
            </a>
          )
        })}
      </p>
    </section>
  )
}
