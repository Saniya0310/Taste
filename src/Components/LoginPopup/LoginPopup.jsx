import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'


const LoginPopup = ({setShowLogin}) => {
  const[CurrState,setCurrState]=useState("Login")
  return (
    <div className='login-popup'>
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{CurrState}</h2>
          <img  onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-inputs">
          {CurrState==="Login"?<></>: <input type="text" placeholder='Your name' required/>}
         <input type="email" placeholder='Ypur email' required/>
          <input type="password" placeholder='Your password' required />
        </div>
        <button>{CurrState==="Sign up"?"Create Account":"Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p> By continuing, I agree to theterms of use & privacy policy</p>
        </div>
        {CurrState==="Login"? <p>Create a new account ?<span onClick={()=>setCurrState("Sign up")}>Click here</span></p>:
         <p>Already have a account ? <span onClick={()=>setCurrState("Login")}>Login</span></p>}
       
       
      </form>
    </div>
  )
}

export default LoginPopup
