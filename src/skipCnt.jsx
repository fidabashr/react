import { useState } from "react";
function App(){
    const [count,setCount]=useState(0)
    
    function handleSubmit(){
        // if(((count+1)%4===0 ||(count+1)%7===0)){

        //     setCount(count+2)
        //     if(((count+2)%4===0 ||(count+2)%7===0)){

        //     setCount(count+3)
            
        // }
        // }
        // else{
        //     setCount(count+1)
        // }
        let next=count+1;
        
        while(((next)%4===0 ||(next)%7===0)){

         

            next++;
           

        }
        setCount(next)

    }
    return(
        <>
        <h1>{count}</h1>
        <button onClick={handleSubmit}>Inc</button>
        </>
    )

}
export default App