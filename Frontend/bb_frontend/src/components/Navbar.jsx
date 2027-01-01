import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className="navsection">
        <div className="title">
            <Link to="/"><h1>ShopKart</h1></Link>
        </div>
        <div className="search">
            <input type="text" placeholder='Search' />
        </div>
        <div className="auth">
            <Link to="/login" style={{marginRight:"30px"}}>Login</Link>
            <Link to ="/signup">Signup</Link>
            <br />
            <Link to="/cart">Cart</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
