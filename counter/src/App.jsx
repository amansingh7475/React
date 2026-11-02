import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  //  yah condition hai 20 se jada nhi hone dega.

  // const addValue = () => {
  //   if (count < 20) {
  //     setCount(count + 1)
  //   }else{
  //     setCount(count)
  //   }
    
  // }


  // isse count 4 baar plus nhi hoga sirf 1 baar hi hoga. q ki sab 1 hi kaam kar rahe hai 

  //  const addValue = () => {
  //   setCount(count + 1);
  //   setCount(count + 1);
  //   setCount(count + 1);
  //   setCount(count + 1);
  // }  


  // isme jitne baar aisa karenge utna plus hoga q ki setCount  1 function leta hai hai toh isme hum 1 previous counter daal denge 
  // aur phir previouCounter ko plus karwa denge.
  
  // const addValue = () => {
  //   setCount(previousCounter => previousCounter + 1);
  //   setCount(previousCounter => previousCounter + 1);
  //   setCount(previousCounter => previousCounter + 1);
  //   setCount((previousCounter) => {
  //     return previousCounter + 1;
  //   });
  // }

  // const removeValue = () => {
  //   if (count > 0) {
  //     setCount(count - 1)
  //   } else {
  //     setCount(count)
  //   }
    
  // }

  return (
    <>
      <h1>Counter</h1>
      <h2>Number : {count} </h2>
      {/* <button onClick={addValue}>Add Value {count} </button> <br />
      <button onClick={removeValue}>Remove value {count} </button> */}

      <button onClick={()=> setCount(count + 1)}>Add Value {count} </button> <br />
      <button onClick={()=> setCount(count - 1)}>Remove value {count} </button>
    </>
  )
}

export default App
