import { AWARDS } from '../constants'

export default function Awards() {
  return (
    <section id="awards">
      <h2>Awards</h2>
      <ul>
        {AWARDS.map((award) => <li key={award}>{award}</li>)}
      </ul>
    </section>
  )
}
