import {
  SiX,
  SiSubstack,
  SiYoutube,
  SiMedium,
  SiFlickr,
  SiGithub,
  SiSoundcloud,
  SiTrakt,
} from '@icons-pack/react-simple-icons'

const iconStyle = {
  width: '1em',
  height: '1em',
  display: 'inline-block',
  flexShrink: 0,
} as const

const LinkedInIcon = () => (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const BloombergIcon = () => (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.48 0h15.04v24H4.48V0zm3.36 3.36v8.64h8.32V3.36H7.84zm0 11.52v5.76h8.32v-5.76H7.84z" />
  </svg>
)

const GoodreadsIcon = () => (
  <svg {...iconStyle} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c6.628 0 12-5.373 12-12S18.628 0 12 0zm0 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-2.5-14.5h5v8.25c0 1.65-1.35 3-3 3s-3-1.35-3-3v-.25h1.5v.25c0 .825.675 1.5 1.5 1.5s1.5-.675 1.5-1.5V9h-3.5V7.5zm5-2.25h-5v1.5h5v-1.5z"/>
  </svg>
)

const iconMap: Record<string, React.FC> = {
  x: () => <SiX {...iconStyle} />,
  linkedin: LinkedInIcon,
  substack: () => <SiSubstack {...iconStyle} />,
  bloomberg: BloombergIcon,
  youtube: () => <SiYoutube {...iconStyle} />,
  medium: () => <SiMedium {...iconStyle} />,
  flickr: () => <SiFlickr {...iconStyle} />,
  github: () => <SiGithub {...iconStyle} />,
  trakt: () => <SiTrakt {...iconStyle} />,
  soundcloud: () => <SiSoundcloud {...iconStyle} />,
  goodreads: GoodreadsIcon,
}

export default function ChannelIcon({ iconKey }: { iconKey: string }) {
  const Icon = iconMap[iconKey]
  return Icon ? <Icon /> : null
}
