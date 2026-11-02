import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  let [counter, setCounter] = useState(0);

  let addValue = () => {
    if (counter <20) {
      setCounter(counter + 1)
    }
    return 20;
  }

  let removeValue = () => {
    if (counter > 0) {
      setCounter(counter - 1)
    }
    return 0;
  }

  return (
    <>
    <h1>Counter App</h1>
    <h2>Counting : {counter}</h2>
    <button onClick={addValue}>Add Value {counter}</button> <br /><br />
    <button onClick={removeValue}>Remove Value {counter}</button>
    </>
  )
}

export default App
