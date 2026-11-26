import { useState } from "react";
function App(){

    const [count,setCount]=useState(0)
    function handleClick(){
       
        if(count<18){
 setCount(count+3)

        }
        else{
            setCount(20)
        }
       
    }

    return(
        <>
        <h1>{count}</h1>
        <button onClick={handleClick}>Inc</button>
        </>
    )
}
export default App