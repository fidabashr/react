// import { useReducer ,useState } from "react";
// function reducer(state,action){
//     if(action.type==="add"){
//         return [...state,action.payload]
//     }
//     if(action.type==="del"){
//         return state.filter((todo,index)=>index!==action.payload)
//     }
//     if(action.type==="edit"){
//         return state.map((todo,index)=>index===action.payload.index?action.payload.task:todo)
//     }
//     return state
// }
// function App(){
//     const [todos,dispatch]=useReducer(reducer,[])

//     const [task ,setTask]=useState("")
//     const [editId,setEditId]=useState(null)
//     function Edit(todo,index){
//         setTask(todo)
//         setEditId(index)

//     }
//     function update(){
//    dispatch({type:"edit",payload:{
//     index:editId,
//     task:task
//    }})
//    setTask("")
//    setEditId(null)
//     }
//     return(
//         <div>
//             <input type="text" value={task} onChange={(e)=>setTask(e.target.value)}/>{editId===null? <button onClick={()=>dispatch({type:"add",payload:task})}>Add</button>
//             :<button onClick={update}>Update</button>}
           
//             <ul>{todos.map((todo,index)=>(<li key={index}>{todo}
//                 <button onClick={()=>dispatch({type:"del",payload:index})}>Delete</button>
//                 <button onClick={()=>Edit(todo,index)}>Edit</button></li>))}</ul>
//         </div>
//     )
// }
// export default App

// import { useReducer,useState } from "react";
// function reducer(state,action){
// if(action.type==="add"){
// return [...state,action.payload]
// }
// if(action.type==="del"){
// return state.filter((todo,index)=>index!==action.payload)
// }
// if(action.type==="edit"){
// return state.map((todo,index)=>
// index===action.payload.index?action.payload.task:todo
// )
// }return state
// }
// function App(){
// const [todos,dispatch]=useReducer(reducer,[])
// const [task,setTask]=useState("")
// const [editId,setEditId]=useState(null)

// function edit(todo,index){
// setTask(todo)
// setEditId(index)
// }
// function update(){
// dispatch({type:"edit",payload:{
//     index:editId,
//     task:task
// }})
// setTask("")
// setEditId(null)

// }
//     return(
//         <div>

// <input value={task} onChange={(e)=>setTask(e.target.value)}/>
// {editId===null?<button onClick={()=>dispatch({type:"add",payload:task})}>Add</button>:<button onClick={update}>Update</button>}
// <ul>{todos.map((todo,index)=>(<li key={index}>{todo}
//     <button onClick={()=>dispatch({type:"del",payload:index})}>Delete</button>
//     <button onClick={()=>edit(todo,index)}>Edit</button>
// </li>))}</ul>
//         </div>
//     )
// }
// export default App

import { useReducer,useState } from "react";
function reducer(state,action){
if(action.type==="add"){
return [...state,action.payload]
}
if(action.type==="del"){
return state.filter((todo,index)=>index!==action.payload)
}
if(action.type==="edit"){
return state.map((todo,index)=>index===action.payload.index?action.payload.task:todo)
}
}
function App(){
    const [todos,dispatch]=useReducer(reducer,[])
    const [task,setTask]=useState("")
    const [ediId,setEditId]=useState(null)

    function edit(todo,index){
setTask(todo)
setEditId(index)
    }
    function Update(){
dispatch({type:"edit",payload:{
    index:ediId,
    task:task
}})
setEditId(null)
setTask("")
    }
    return(
        <div>
            <input value={task} onChange={(e)=>setTask(e.target.value)}/>
            {ediId===null? <button onClick={()=>dispatch({type:"add",payload:task} ,setTask(""))}>Add</button>:<button onClick={Update}>Update</button>}
           
            <ul>{todos.map((todo,index)=>(<li key={index}>{todo}
                <button onClick={()=>dispatch({type:"del",payload:index})}>Delete</button>
                <button onClick={()=>edit(todo,index)}>Edit</button>
            </li>))}</ul>
            
        </div>
    )

}
export default App