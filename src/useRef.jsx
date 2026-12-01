// import React from 'react';
// import {useRef} from 'react'
// function App(){

// const val=useRef(null)
// function handle(){
// console.log(val.current.value)
// }
// return(
//   <div>
//   <input ref={val} />
//   <button onClick={handle}>Submit</button>
//   </div>
// )
// }
// export default App


// import {useRef} from 'react'
// function App(){
//   const inputRef=useRef(null)
// return(
//   <div>
//   <input ref={inputRef}/>
//   <button onClick={()=>inputRef.current.focus()}>Focus</button>
//   </div>
// )
// }
// export default App

import {useRef} from 'react'
function App(){
const inputRef=useRef(null)
function handle(){
  inputRef.current.style.backgroundColor="red"
}
return(
  <div >
  <h1 ref={inputRef}>Fida</h1>
  <button onClick={handle}>Change</button>
  </div>
)
}
export default App