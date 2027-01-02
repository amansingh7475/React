import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import AddTodo from './component/AddTodo'
import Todos from './component/Todos'

function App() {

  return (
    <>
      <div>React Toolkit</div>
      <AddTodo/>
      <Todos/>
    </>
  )
}

export default App
