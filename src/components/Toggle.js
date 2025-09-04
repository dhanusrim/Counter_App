import React, { useState } from 'react'

function Toggle() {
    // syntax for useState(useEffect)
    const [isDark,setDark]=useState(false);

  return (
    <div style={{
        backgroundColor:isDark?'#222':'#fff',
        height:'100vh',
        color: isDark? '#fff':'#222',
        textAlign:'center',
        paddingTop:'80PX'}}>
        <button onClick={()=>setDark(!isDark)} >Toggle theme</button> <br/> <br/>
        <h1 >{isDark?'WELCOME TO DARK THEME':'WELCOME TO WHITE THEME'} </h1>
    </div>
  )
}

export default Toggle