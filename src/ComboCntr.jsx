import { useState } from "react";
function App(){
const [score,setScore]=useState(0)
const [combo,setCombo]=useState(1)

function handleClick(){
     setScore(score+combo)
    if((score+combo)%5===0){
        setCombo(1)
        
    }else{
        setCombo(combo+1)
    }
   
}
function reset(){
setCombo(1)
setScore(0)
}
return(
    <>
    <h1>Score:{score}</h1>
    <h1>Combo:{combo}</h1>
    <button onClick={handleClick}>Inc</button>
    <button onClick={reset}>Reset</button></>
    
)
}
export default App