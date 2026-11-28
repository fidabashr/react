import { useState,useRef,useEffect } from "react";
function App(){
const [pass,setPass]=useState("")
const [strength,setStrength]=useState("")
const foc=useRef(null)

useEffect(()=>{
    const checks=[/[a-z]/.test(pass),
    /[A-Z]/.test(pass),
    /\d/.test(pass),
    /[^A-Za-z0-9]/.test(pass),
pass.length>=8
    ]
    const score=checks.filter(Boolean).length
if(score>4){
setStrength("Strong")
}
else if(score>=2){
    setStrength("Medium")
}else{
    setStrength("Weak")
}

},[pass])

function focus(){
    foc.current.focus()
}
return(
    <>
    <input ref={foc} value={pass} onChange={(e)=>setPass(e.target.value)}/>
    <button onClick={focus}>Focus</button>
    <h1>{pass?strength:"enter password"}</h1>
    <h3>{pass.length}</h3>
    </>
)
}
export default App