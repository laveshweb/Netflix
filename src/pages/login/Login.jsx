import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import { logIn, signUp } from '../../firebase'
import netflix from '../../assets/netflix_spinner.gif'

const Login = () => {

  const [signState, setSignState] = useState("Sign In");
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [loading , setloading] = useState(false)
   


  
  const user_auth = async(event) =>{
    event.preventDefault();
    setloading(true);
    if(signState==="Sign In"){
      await logIn(email , password);
    }else{
      await signUp(name , email , password)
    }
     setloading(false);
  }

  return (
    loading?<div className="lspinner">
      <img src={netflix} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} className='LL' />
      <div className="LF">
        <h1>{signState}</h1>
        <form >
          {signState === "Sign Up" ? <input value={name} onChange={(e)=>{
setname(e.target.value )}} type="text" placeholder='Your name' /> : <></>}

          <input  value={email} onChange={(e)=>{
setemail(e.target.value )}} type="email" placeholder='Email' />
          <input  value={password} onChange={(e)=>{
setpassword(e.target.value) }} type="password" placeholder='Enter your Password' />
          <br />
          <button onClick={user_auth} type='submit'>
            {signState}
          </button>
          <div className="FH">
            <div className="rem">
              <input type="checkbox" className="check" />
              <label >Remember me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="FS">
          {signState === "Sign Up" ? <p>New to Netflix? <span onClick={() => { setSignState("Sign In") }}>Sign Up Now </span></p> :
            <p>Already have account? <span onClick={() => { setSignState("Sign Up") }}>Sign In Now</span></p>}


        </div>
      </div>
    </div>
  )
}

export default Login
