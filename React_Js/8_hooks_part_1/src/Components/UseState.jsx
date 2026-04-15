import React from 'react'
import { useState } from 'react'

const App = () => {
const [count ,setCount]=useState("Prerna");
console.log("Component render, count is:",count);
  return (
    <div>
      <button onClick={()=>{
        setCount(count + 10);
      }}>Click</button>
    </div>
  )
}

export default App;

