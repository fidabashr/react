// import { useState } from "react";
// function App(){
// const [num,setNum]=useState(0)
// const [next,setNext]=useState(1)
// function handle(){
// setNum(next-1)
// setNext(num+next)
// }
// return(
//     <>
//     <h1>{next}</h1>
//     <button onClick={handle}>Next</button>

//     </>
// )

// }
// export default App
// import { useState } from "react";
// function App(){
// const [num,setNum]=useState(0)
// const [next,setNext]=useState(0)
// function handle(){

// setNext((num+next))
// setNum(next+1)
// }
// return(
//     <>
//     <h1>{next}</h1>
//     <button onClick={handle}>Next</button>

//     </>
// )

// }
// export default App
import { useState } from "react";
function App(){
const [num,setNum]=useState([0,1])
const [next,setNext]=useState(0)
let jump=0
function handle(){

jump=num[0]+num[1]
setNext(next+jump)
let Ary=num.slice(1)

setNum([...Ary,jump])

}
return(
    <>
    <h1>{next}</h1>
    <button onClick={handle}>Next</button>

    </>
)

}
export default App