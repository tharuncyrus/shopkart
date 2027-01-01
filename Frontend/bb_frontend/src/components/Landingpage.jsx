import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Displayproducts from './Displayproducts'
import Login from './Login'
import Signup from './Signup'
import Navbar from './Navbar'
import Singleproduct from '../../Singleproduct'
import Showcart from './Showcart'

const Landingpage = () => {
  return (
    <div>
        <Navbar />
        <Routes>
            <Route path='/' element = {<Displayproducts/>} />
            <Route path="/get-product/:id" element={<Singleproduct />}/>
            <Route path='/login' element = {<Login/>} />
            <Route path='/signup' element = {<Signup/>} />
            <Route path='/cart' element = {<Showcart/>} />
        </Routes>
    </div>
  )
}

export default Landingpage
