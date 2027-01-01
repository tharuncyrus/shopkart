import React, { useState } from 'react'
import axios from "axios"


const Signup = () => {
    const [name,setName]= useState("")
    const [email,setEmail]= useState("")
    const [password,setPassword]= useState("")


    const registerhandler =async(e)=>{
        e.preventDefault()
        console.log(name,email,password)
        try {
            const response = await axios.post("http://localhost:5000/user-register",{
                name,email,password
            })
            alert("Registration Succesfull")
        } catch (error) {
            alert("something wrong")
        }
    }




  return (
   <div className="body">
     <div className="authform">
        <form className='formsection' onSubmit={registerhandler}>
        <h2>Register</h2>
        <div className="">
        <h3>
         Username:
        </h3>
        <input type="text" placeholder="Username" value={name} onChange={(e)=>setName(e.target.value)}/>  
        </div>
        <div className="">
        <h3>
         Email:
        </h3>
        <input type="text" placeholder="Emailid" value={email} onChange={(e)=>setEmail(e.target.value)}/>  
        </div>
        <div className="">
        <h3>
            Password:
        </h3>
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <br />
      <button type='submit'>Signup</button>
    </form>
    </div>
   </div>
  )
}

export default Signup
