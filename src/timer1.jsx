import {useState,useEffect} from 'react'
function App(){
const [time,setTime]=useState(0)
const [running,setRunning]=useState(true)
useEffect(()=>{
if(!running){
    return 
}
setTimeout(()=>{
   if(time<50) {
    setTime(prev=>prev+1)
}

},300)
},[time,running])
function begin(){
setRunning(true)
if(time===50){
    setTime(0)
}


}
function Tstp(){
    setRunning(false)

}
    return(
        <div>
            <h1>{time}</h1>
            <button onClick={begin}>Start</button>
            <button onClick={Tstp}>Pause</button>
        </div>
    )
}
export default App