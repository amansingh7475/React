import {useState, useEffect} from 'react'
import './App.css'

function App() {

  const [date, setDate] = useState(null);

  useEffect(()=>{
    setInterval(()=>{
      const d = new Date();
      setDate(d.toLocaleTimeString());
    },5000)

  },[]);

  return (
    <>
        <h1>Date or Time</h1>
        <p>{date}</p>
    </>
  )
}

export default App
