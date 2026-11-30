import { CHANNELS } from '../constants'
import ChannelIcon from './ChannelIcon'
export default function FindMe() {
  return (
    <section id="find-me">
      <h2>Find Me</h2>
      <p className="findme-inline">
        {CHANNELS.map((ch) => (
          <span key={ch.url}>
            <a
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="findme-icon-link"
              title={ch.name}
              aria-label={ch.name}
            >
              <ChannelIcon iconKey={ch.iconKey} />
            </a>
          </span>
 ))}
      </p>
    </section>
  )
}
