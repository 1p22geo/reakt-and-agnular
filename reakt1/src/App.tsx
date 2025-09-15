import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Header } from './components/Header/header'
import { Footer } from './components/Footer/footer'
import { Main } from './components/Main/main'
import { Card } from './components/Card/card'

function App() {
  const cards = ["React", "Vite", "Typescript"]

  return (
    <>
      <Header>
        Aplikacja
      </Header>
      <Main>
        {cards.map(card => <Card key={card} title={card}>Lots and lots of text about {card}</Card>)}
      </Main>
      <Footer />
    </>
  )
}

export default App
