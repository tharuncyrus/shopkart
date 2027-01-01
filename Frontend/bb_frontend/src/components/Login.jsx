import React, {useState} from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginsuccess } from '../Rdx/authslice'


const Login = () => {
    const [email,setEmail]= useState("")
    const [password,setPassword]= useState("")

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const loginhandler =async(e)=>{
        e.preventDefault()
        console.log(email,password)
        try {
            const response = await axios.post("http://localhost:5000/user-login",{
                email,password
            })
            alert("Login Succesful")
            navigate("/")
            // localStorage.setItem("usertoken",response.data.token)
            dispatch(loginsuccess(response.data.token))
            console.log(response.data)
        } catch (error) {
            console.log(error.message) 
            alert("something wrong")
        }
    }
  return (
    <div className="body">
        <div className="authform">
        <form className='formsection' onSubmit={loginhandler}>
        <h2>Login</h2>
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
      <button type='submit'>Login</button>
    </form>
    </div>
    </div>
  )
}

export default Login
