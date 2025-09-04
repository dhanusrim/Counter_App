import React, { useState } from 'react'

function Condition() {
const [num,setNum]=useState(0);
  return (
    <div>
        <h1>NUMBER:{num}</h1>
        <h2>{num%2===0?'even':'odd'}</h2>
        <button onClick={()=>setNum(num+1)}>Increment</button>
    </div>
  )
}

export default Condition