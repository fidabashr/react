import { useState } from "react";
function App(){

    const [count,setCount]=useState(50)
    const [click,setClick]=useState(1);
    function handleSubmit(){
        setClick(prev=>prev+1)
        setCount(count-click)
    }
    return(
        <>
        <h1>{count}</h1>
        <button onClick={handleSubmit}>Dec</button>
        </>
    )
}export default App