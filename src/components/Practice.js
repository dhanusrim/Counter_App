// import React, { useState } from 'react'

// function Practice() {
//     // syntax
//     const [count,setCount]=useState(0);
//   return (
    
//     <div style={{margin:'50px 0px 0px 50px '}}>
        
//         <button onClick={()=>{setCount(count+1)}} >+</button>
//         <h3>COUNT:{count}</h3>
//         <button onClick={()=>{if(count>0){setCount(count-1)}}}>-</button>
//         <button onClick={()=>{setCount(0)}}>Reset</button>
//     </div>
//   )
// }

// export default Practice

// import React, { useState, useEffect } from 'react';

// function Practice() {
//   const [time, setTime] = useState(new Date());

//   useEffect(() => {
//     // Update the time every second
//     const timer = setInterval(() => {
//       setTime(new Date());
//     }, 1000);

//     // Cleanup the timer on unmount
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div style={{ margin: '50px' }}>
//       <h2>Current Time:</h2>
//       <h3>{time.toLocaleTimeString()}</h3>
//     </div>
//   );
// }

// export default Practice;

import React, { useState } from 'react'

function Practice() {
    const[isvisible,setVisible]=useState(false);
  return (
    <div>
        <button onClick={()=>{setVisible(!isvisible)}}>{isvisible?'show':'hide'}</button>
        <p>{!isvisible?'hai dhanu! this is very important that your are a good developer in future':''}</p>
    </div>
  )
}

export default Practice
