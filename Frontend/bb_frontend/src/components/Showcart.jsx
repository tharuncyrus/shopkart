import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch ,useSelector } from 'react-redux'
import { deleteItem } from '../Rdx/cartSlice'
import { showCart } from '../Rdx/cartSlice'


const carturl = "http://localhost:5000/api/cart-product"
const removeitem = "http://localhost:5000/api/delete"
const Showcart = () => {

    const dispatch = useDispatch()
    const[cartDetail,setCartDetail] = useState([])
    const cartProducts = useSelector(state=>state.cart.items)
    console.log(cartProducts)
    const Token = localStorage.getItem("usertoken")
    // console.log(Token)
    const cartHandler =async()=>{
        try {
            const cartresponse = await axios.get(carturl,{
                headers:{Authorization : `Bearer ${Token}`}
            })
            console.log(cartresponse.data.cart.items)
            // setCartDetail(cartresponse.data.cart.items)
            dispatch(showCart(cartresponse.data.cart.items))

        } catch (error) {
            
        }
    }
    useEffect(()=>{
        cartHandler()

    },[])
    const deleteHandler = async(productId)=>{
        try {
            const response = await axios.delete(`${removeitem}/${productId}`,
              {headers:{Authorization : `Bearer ${Token}`}

                }
            )
           dispatch(deleteItem(response.data.cart.items))
           alert(`${productId} is deleted`)
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div>
      {/* {cartDetail?.map((item)=>{
        return (
            <div className="" key={item._id}>
                <h1>{item.product.name}</h1>
                <h1>{item.product._id}</h1>
                <h1>{item.quantity}</h1>
                <button onClick={()=>deleteHandler(item.product._id)}>deleteItem</button>
            </div>
        )
      })} */}
      {cartProducts.map((item)=>{
        return(
            <div className="" key={item._id}>
                <h1>{item.product.name}</h1>
                <h1>{item.product._id}</h1>
                <h1>{item.quantity}</h1>
                <button onClick={()=>deleteHandler(item.product._id)}>deleteItem</button>
            </div>
        )
      })}
    </div>
  )
}

export default Showcart
