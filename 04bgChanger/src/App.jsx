import { useState } from "react";

function App() {

  const [color , setColor ] = useState("white")

  return (
    <div className="w-full h-screen duration-200" style = {{backgroundColor: color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 ">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <h1 className="outline-none px-4 py-1 rounded-full text-yellow-600 ">Choose any color : </h1>
          <button 
          onClick={() => setColor("Red")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg" 
          style={{backgroundColor: "red"}}    
          >Red</button>
          <button 
          onClick={() => setColor("Green")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg" 
          style={{backgroundColor: "green"}}
          >Green</button>
          <button 
          onClick={() => setColor("Blue")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg" 
          style={{backgroundColor: "Blue"}}
          >Blue</button>
          <button 
          onClick={() => setColor("black")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg "
          style={{backgroundColor:"black"}} 
          >Black</button>
          <button 
          onClick={() => setColor("Yellow")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg "
          style={{backgroundColor:"Yellow"}} 
          >Yellow</button>
          <button 
          onClick={() => setColor("Orange")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg "
          style={{backgroundColor:"Orange"}} 
          >Orange</button>
          <button 
          onClick={() => setColor("Skyblue")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg "
          style={{backgroundColor:"Skyblue"}} 
          >SkyBlue</button>
        </div>
      </div>
    </div>
  )
}

export default App
