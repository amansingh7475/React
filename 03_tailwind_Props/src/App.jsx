import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)

  let myObj = {
    username: "Aman",
    age : 21
  }

  return (
    <>
      <h2 className='bg-green-800 p-4 text-black rounded-xl'>Tailwind </h2>
      <Card username = "Aman Singh" btnText="Click Me" someObj={myObj} />
      <Card />
    </>
  )
}

export default App
