import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {
  const [color, setColor] = useState('olive')

  return (
    <div className='w-full h-screen duration-200 ' 
    style={{backgroundColor : color}}>
      <div className='text-black fixed flex flex-wrap justify-center bottom-12
      inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center  bg-white rounded-3xl px-3 py-2 '>
          <button className='outline-none px-4 mx-1.5 rounded-full py-0.5 text-white '
          style={{backgroundColor:"red"}}
          onClick={()=> setColor("Red")}>Red</button>
          <button className='outline-none px-4 mx-1.5 rounded-full py-0.5 text-white '
          style={{backgroundColor:"green"}}
          onClick={()=> setColor("green")}>Green</button>
          <button className='outline-none px-4 mx-1.5 rounded-full py-0.5 text-white '
          style={{backgroundColor:"blue"}}
          onClick={()=> setColor("blue")}>Blue</button>
          <button className='outline-none px-4 mx-1.5 rounded-full py-0.5 text-white '
          style={{backgroundColor:"black"}}
          onClick={()=> setColor("black")}>Black</button>
          <button className='outline-none px-4 mx-1.5 rounded-full py-0.5 text-white '
          style={{backgroundColor:"yellow"}}
          onClick={()=> setColor("yellow")}>Yellow</button>
          <button className='outline-none px-4 mx-1.5 rounded-full py-0.5 text-white '
          style={{backgroundColor:"skyblue"}}
          onClick={()=> setColor("skyblue")}>SkyBlue</button>
        </div>
      </div>
    </div>
  )
}

export default App
