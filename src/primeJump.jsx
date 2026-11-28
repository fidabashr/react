import { useState } from "react";
function App(){
const [num,setNum]=useState(2)
const[count,setCount]=useState(0)
let isPrime=true;
let i=2
let n=num+1;
while(i<n-1){
 if(n%i===0){
   isPrime=false
    n++
  }
  
  i++
  if(isPrime){
     setNum(n)
  }
  
}
 
  let jump=count+num



function Inc(){
setCount(jump)
setNum(num+1)
}
return(
    <>
    <h1>{count}</h1>
    <button onClick={Inc}>Jump</button>
    </>
)
}
export default App