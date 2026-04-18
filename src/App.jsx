import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [len,setLen] = useState(10);
  const [numAllow,setNumAllow]=useState(false)
  const [charAllow,setAllow]=useState(false)
  const [pass,setPassword]=useState("")

  return (
    <>
      <div className='text-5xl text-center'>Password Generator</div>
    </>
  )
}

export default App
