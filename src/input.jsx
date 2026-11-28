import { useRef,useEffect } from "react";
function App(){
const nameRef=useRef(null)
const emailRef=useRef(null)
const passwordRef=useRef(null)

const fields=[nameRef,emailRef,passwordRef]
useEffect(()=>{
    nameRef.current.focus()
},[])

function focusNext(){
const emptyField=fields.find(
    ref=>!ref.current.value.trim()
);
if(emptyField){
    emptyField.current.focus()
}else{
    alert("All field completed")
}
}
return(
    <div>
        <input ref={nameRef}/>
        <input ref={emailRef}/>
        <input ref={passwordRef}/>
        <button onClick={focusNext}>Next</button>
    </div>
)
}
export default App