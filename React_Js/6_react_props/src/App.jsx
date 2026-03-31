import React from 'react'
import Student from "./Student";

function App() {
  return (
    <div>
      <h1>Props Example</h1>

      <Student name ="Prerna" age={22} />
      <Student name ="Aisha" age={26} />
    </div>
  );
}

export default App
