import { CHANNELS } from '../constants'
import ChannelIcon from './ChannelIcon'

/**
 * Section title and compact channel chip sharing one underline.
 */
export default function SectionHeader({ title, sectionId }: { title: string; sectionId: string }) {
  const linked = CHANNELS.filter((c) => c.sectionId === sectionId)

  return (
    <div className="section-head">
      <h2>{title}</h2>
      {linked.map((ch) => (
        <a
          key={ch.url}
          href={ch.url}
          target="_blank"
          rel="noopener noreferrer"
          className="section-head-link"
          title={ch.name}
          aria-label={ch.name}
        >
          <ChannelIcon iconKey={ch.iconKey} />
        </a>
      ))}
    </div>
  )
}
