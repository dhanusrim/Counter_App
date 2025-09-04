import React, { useEffect, useState } from 'react'

function Effect() {
//state variable syntax
const[name,setName]=useState('');

useEffect(()=>{
    const saved=localStorage.getItem('name');
    if(saved) setName(saved);
},[]); 

const handleChange=(e)=>{
    setName(e.target.value);

    // get name from value from and store in local storage web browser
    localStorage.setItem('name',e.target.value)
}
  return (
    <div>
        <input type='text' placeholder='Enter your name' value={name} onChange={handleChange}></input> 
        <p>Hello,{name || 'stranger'}</p>
    </div>
  )
}

export default Effect 