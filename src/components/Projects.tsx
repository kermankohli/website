import type { Project } from '../constants'
import { PROJECTS } from '../constants'

function ListItem({ item }: { item: Project }) {
  if (item.url) {
    return (
      <li>
        <a href={item.url} target="_blank">{item.name}</a>
      </li>
    )
  }
  return <li>{item.name}</li>
}

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects & Companies</h2>
      <ul>
        {PROJECTS.map((p) => <ListItem key={p.name} item={p} />)}
      </ul>
    </section>
  )
}
