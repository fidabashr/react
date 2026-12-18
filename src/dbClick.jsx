import {useState,useRef} from 'react';
function App(){
  const [count,setCount]=useState(0)
  const val=useRef(false)
  function handle(){
if(val.current){
  return
}
val.current=true;
setCount(count+1)
setTimeout(()=>{
 val.current=false
},1000)
  }
  return(
    <>
    <h1>{count}</h1>
    <button onClick={handle}>Add</button>
    </>
  )
}
export default App