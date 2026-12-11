import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter , setCounter] = useState(0)

  let addValue = () =>{
    setCounter(counter + 1 )
    // setCounter(prevCounter => prevCounter + 4 )
    // setCounter(prevCounter => prevCounter + 1 )
    // setCounter(prevCounter => prevCounter + 1 )
    // setCounter(prevCounter => prevCounter + 1)

  }

  let removeValue = () =>{
    setCounter(counter - 1 )
  }
  

  return (
    <>
     <h1>Aman + React</h1>
     <h2>Counter value : {counter} </h2>

     <button
     onClick={addValue} >Add Value {counter} </button>
     <button
     onClick={removeValue} >Remove Value</button>

    {/* <button onClick={() => setCounter(counter + 1)}>Add Value</button>
    <button onClick={() => setCounter(counter - 1)}>Remove Value</button> */}

    {/* <button onClick={()=> {if (counter < 20) {
          setCounter(counter + 1)
        } {
          
        }}} > Add Counter</button> <br /><br />
        <button onClick={()=> {if (counter > 0) {setCounter(counter - 1)} {
        }}}>Remove Counter</button> */}
      
    </>
  )
}

export default App


 