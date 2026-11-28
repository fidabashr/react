import { useState,useRef,useEffect } from "react";
function App(){

    const [time,setTime]=useState(10)
    const [running,setRunning]=useState(false)
    const intervalRef =useRef(null)

    useEffect(()=>{
        if(!running){
            return
        }
        intervalRef.current=setInterval(()=>{
            setTime(prev=>{
            if(prev<=1){
                clearInterval(intervalRef.current)
                setRunning(false)
                return 0
            }return prev-1
        });
    },1000)

    return ()=>{
        clearInterval(intervalRef.current)
    }
    },[running])
    function handleStart(){
     if(time>0){
        setRunning(true)
     }
    }
    function handlePause(){
     setRunning(false)
    }
    function handleStop(){
        setRunning(false)
        setTime(10)

    }

return(
    <div>
        <h1>{time}</h1>
        {time===0 && <h1>Time's Up!!</h1>}
        <button disabled={running || time===0} onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleStop}>Stop</button>
    </div>
)
}
export default App