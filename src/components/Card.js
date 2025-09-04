import React, { useState } from 'react'
import product from '../images/product.png'
import '../css/style.css'
function Card() {
    // syntax for usestate
    const[count,setCount]=useState(0)
    return (
    <div style={{margin:'50px 0px 0px 200px', display:'flex'}}>
        
        <div className="card" style={{width:'18rem'}}>
            <img src={product} class="card-img-top" alt="product1" style={{padding:'10px 10px 10px 10px'}}/>
            <div className="card-body">yhyhyn
            <h5 className="card-title" >iPhone 16 Plus </h5>
            <p className="card-text">From the Passwords app to Private Browsing on Safari to the Health app, iPhone helps keep you in control of what you share.</p>
            {/* <button onClick={()=>{setCount(count+1)}} style={{borderRadius:'5px'}}>+</button> */}
            {/* <button type='button' className='btn btn-primary'>Add to card({count})</button>  */}
            {/* <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{borderRadius:'5px'}}>-</button> */}

            <button type='button' className='btn btn-primary'>
            <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{borderRadius:'5px'}} className='btn btn-lite'><h3>-</h3></button>
                Add Cart {count}
            <button onClick={()=>{setCount(count+1)}} style={{borderRadius:'5px'}} className='btn btn-lite'><h3>+</h3></button>
            </button> 
        </div>
        </div>

        <div className="card" style={{width:'18rem',marginLeft:'50px'}}>
            <img src={product} class="card-img-top" alt="product1" style={{padding:'10px 10px 10px 10px'}}/>
            <div className="card-body">yhyhyn
            <h5 className="card-title" >iPhone 16 Plus </h5>
            <p className="card-text">From the Passwords app to Private Browsing on Safari to the Health app, iPhone helps keep you in control of what you share.</p>
            {/* <button onClick={()=>{setCount(count+1)}} style={{borderRadius:'5px'}}>+</button> */}
            {/* <button type='button' className='btn btn-primary'>Add to card({count})</button>  */}
            {/* <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{borderRadius:'5px'}}>-</button> */}

            <button type='button' className='btn btn-primary'>
            <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{borderRadius:'5px'}} className='btn btn-lite'><h3>-</h3></button>
                Add Cart {count}
            <button onClick={()=>{setCount(count+1)}} style={{borderRadius:'5px'}} className='btn btn-lite'><h3>+</h3></button>
            </button> 
        </div>
        </div>

        <div className="card" style={{width:'18rem',marginLeft:'50px'}}>
            <img src={product} class="card-img-top" alt="product1" style={{padding:'10px 10px 10px 10px'}}/>
            <div className="card-body">yhyhyn
            <h5 className="card-title" >iPhone 16 Plus </h5>
            <p className="card-text">From the Passwords app to Private Browsing on Safari to the Health app, iPhone helps keep you in control of what you share.</p>
            {/* <button onClick={()=>{setCount(count+1)}} style={{borderRadius:'5px'}}>+</button> */}
            {/* <button type='button' className='btn btn-primary'>Add to card({count})</button>  */}
            {/* <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{borderRadius:'5px'}}>-</button> */}

            <button type='button' className='btn btn-primary'>
            <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{borderRadius:'5px'}} className='btn btn-lite'><h3>-</h3></button>
                Add Cart {count}
            <button onClick={()=>{setCount(count+1)}} style={{borderRadius:'5px'}} className='btn btn-lite'><h3>+</h3></button>
            </button> 
        </div>
        </div>
    </div>
  )
}

export default Card