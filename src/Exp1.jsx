import { useEffect, useState } from "react";
function App(){
    
    const [find,setFind]=useState("")
    const inputRef=useRef(null)
   const fruits=["Apple","Orange","Grape","Pineapple"]
   useEffect(()=>{
   inputRef.focus()
   
   },[find])
   const fruitie=fruits.filter((fruit)=>
        fruit.toLowerCase().includes(find.toLowerCase())
           
        
     )

    
    return(
        <>
         <input ref={inputRef} value={find} onChange={(e)=> setFind(e.target.value)}/>
        {fruitie.map((item)=>(<li key={item}>{item}</li>))}</>
       
    )
}
export default App