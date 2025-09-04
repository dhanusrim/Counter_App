import React, { useState } from 'react'

function Counter() {

// synatx for state
const[Count,setCount]=useState(0)

// increment function
// const increment=()=>{
//     setCount(Count+1);
// }

//decrement function 
// const decrement=()=>{
//     if(Count>0)
//     {
//         setCount(Count-1);
//     }
//     else{
//         window.alert('please select a card')
//     }  
// }
  return (
    <div style={{display:'flex', justifyContent:'center',paddingTop:'80px'}}>
        <button onClick={()=>setCount(Count+1)} style={{borderRadius:'20px'}}>+</button>
        <form>
          <input type='number' value={Count} ></input>
        </form>
        <button onClick={()=>{if(Count>0){setCount(Count-1)}}} style={{borderRadius:'20px'}}>-</button>
    </div>
  )
}

export default Counter