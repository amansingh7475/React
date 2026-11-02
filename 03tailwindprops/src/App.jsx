import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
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
     <h1 className='bg-green-400  text-black p-4 rounded-2xl mb-4'>Tailwind test</h1>
     <Card username = "Aman Singh" btnText="Click Me" someObj={myObj} />
     <Card username="Aman Rajput" btnText="Visit Me"/>
    </>
  )
}

export default App
