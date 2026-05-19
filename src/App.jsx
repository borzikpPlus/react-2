import { useState, useEffect } from 'react'
import ClubInfo from './components/ClubInfo'
import Achievements from './components/Achievements'
import Squad from './components/Squad'
import { getRandomStyle } from './styles'

function App() {
  const [style, setStyle] = useState(getRandomStyle())

  useEffect(() => {
    document.body.style.backgroundColor = style.body.backgroundColor
    document.body.style.color = style.body.color
  }, [style])

  function changeStyle() {
    setStyle(getRandomStyle())
  }

  return (
    <div className="container">
      <h1 style={style.title}>Футбольный клуб</h1>
      <button onClick={changeStyle} style={{ padding: "8px 16px", marginBottom: "10px", cursor: "pointer" }}>
        Поменять стиль
      </button>
      <ClubInfo style={style} />
      <Achievements style={style} />
      <Squad style={style} />
    </div>
  )
}

export default App
