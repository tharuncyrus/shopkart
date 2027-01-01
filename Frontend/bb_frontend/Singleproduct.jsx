import React, { useEffect, useState } from 'react'
import axios from "axios"
import { useParams } from 'react-router-dom'


const Singleproduct = () => {
    const [product,setProduct]=useState({})
    const {id} = useParams()
    console.log({id})
    const url = "http://localhost:5000/api/get-product"
    const producthandler = async()=>{
        try {
            const response = await axios.get(`${url}/${id}`)
            console.log(response)
            setProduct(response.data)
        } catch (error) {
            
        }
    }
    useEffect(()=>{
        producthandler()
    },[])
  return (
    <div>
        <img src={`http://localhost:5000${product.image}`} alt="" />
    <div className="">
      {product.name}
     </div>
      <div>
      {product.desc}
      </div>
    </div>
  )
}

export default Singleproduct
