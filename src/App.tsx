import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Pilotcut</h1>
      ---
      <p>upload or drag</p>
      <button>Cut</button>
    </>
  )
}

export default App
