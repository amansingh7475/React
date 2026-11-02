import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const [count, setCount] = useState(0)

  const addValue = () => {
    if (count <20) {
      return setCount(count + 1);
    }else{
      return setCount(count);
    }
    
  }

  const removeValue = () => {
    if (count>0) {
      return setCount(count - 1);
    } else {
      return setCount(count);
    }
   
  }


  return (
    <>
      <h1>Counter</h1>
      <h3>counting number : {count}</h3>
      <button onClick={addValue}>Add Value</button><br />
      <button onClick={removeValue} >Remove Value</button>
    </>
  )
}

export default App
