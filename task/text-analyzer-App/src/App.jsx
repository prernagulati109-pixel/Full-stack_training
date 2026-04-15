import { useState } from "react"
import InputBox from "./components/InputBox";
import AnalysisPanel from "./components/AnalysisPanel";
import Warning from "./components/Warning";
import Preview from "./components/Preview";


function App() {
  const [text,setText] = useState("");
  return (
    <>
     <inputBox text={text} setText={setText}/>
     <AnalysisPanel text={text} />
     <Warning text={text} />
     <Preview text={text} />
    </>
  );
}

export default App
