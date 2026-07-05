import { Ticker, About, FindMe, Writing, Photos, Reading, GitHub, WorldMap } from './components'

function App() {
  return (
    <>
      <Ticker />
      <main>
        <About />
        <FindMe />
        <Writing />
        <Photos />
        <Reading />
        <GitHub />
        <WorldMap />
      </main>
    </>
  )
}

export default App
