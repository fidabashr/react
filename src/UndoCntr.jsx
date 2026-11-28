import { useState } from "react";
function App(){
const[count,setCount]=useState(0)
const[history,setHistory]=useState([])
function handleSubmit(){
setHistory([...history,count])
setCount(count+1)
}

function Undo(){
setCount(history[history.length-1])
const Ary=history.slice(0,history.length-1)
setHistory(Ary)
}

return(
    <>
    <h1>{count}</h1>
    <button onClick={handleSubmit}>Inc</button>
    <button onClick={Undo}>Undo</button>
    </>
)
}
export default App