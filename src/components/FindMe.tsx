import { CHANNELS } from '../constants'
import ChannelIcon from './ChannelIcon'

export default function FindMe() {
  return (
    <section id="find-me">
      <h2>Find Me</h2>
      <div className="findme-grid">
        {CHANNELS.map((ch) => (
          <a key={ch.url} href={ch.url} target="_blank" className="findme-item">
            <ChannelIcon iconKey={ch.iconKey} />
            {ch.name}
          </a>
        ))}
      </div>
    </section>
  )
}
