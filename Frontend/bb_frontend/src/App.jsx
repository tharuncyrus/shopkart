import React from 'react'
import Navbar from './components/Navbar'
import Displayproducts from './components/Displayproducts'
import Login from './components/Login'
import Signup from './components/Signup'

const App = () => {
  return (
    <div>
      <Navbar />
      <Displayproducts />
      <Login />
      <Signup />
    </div>
  )
}

export default App
