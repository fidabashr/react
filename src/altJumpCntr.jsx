import { useState } from "react";


function App(){
    const [count,setCount]=useState(0)
const [click,setClick]=useState(0)
  
    function handleSubmit(){
         setClick(click+1)
        if(click%2===0){
             setCount(count+2)
    
        }else{
            setCount(count+3)
        }
    
    
    }
    function reset(){
        setClick(0)
        setCount(0)
    }

    return(
        <>
        <h1>{count}</h1>
        <button onClick={handleSubmit}>Inc</button>
        <button onClick={reset}>Reset</button>
        </>
    )
}
export default App