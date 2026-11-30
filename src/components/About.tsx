import { PROFILE, CURRENT_COMPANIES, CHANNELS } from '../constants'
import ChannelIcon from './ChannelIcon'

export default function About() {
  return (
    <section id="about">
      <small>{PROFILE.role}</small>
      <h1>{PROFILE.name}</h1>
      <div className="company-row">
        {CURRENT_COMPANIES.map((c) => (
          <a key={c.url} href={c.url} target="_blank" rel="noopener noreferrer" className="company-chip">
            <img src={c.icon} alt="" className="bio-icon" />
            {c.text}
          </a>
        ))}
      </div>
      <p className="about-bio">
        {PROFILE.bio.map((part, i) => (typeof part === 'string' ? <span key={i} className="about-bio-line">{part}</span> : null))}
      </p>
      <p className="findme-inline">
        {CHANNELS.filter((ch) => !ch.sectionId).map((ch) => (
          <a
            key={ch.url}
            href={ch.url}
            target="_blank"
            rel="noopener noreferrer"
            className="findme-icon-link"
            title={ch.name}
            aria-label={ch.name}
          >
            <ChannelIcon iconKey={ch.iconKey} />
          </a>
        ))}
      </p>
    </section>
  )
}
