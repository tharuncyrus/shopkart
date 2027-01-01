import React, { useState, useEffect } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../Rdx/cartSlice'

const Displayproducts = () => {
    const dispatch = useDispatch()
    const [products, setProducts] = useState([])

    const producthandler = async () => {
        try {

            const response = await axios.get(
                "http://localhost:5000/api/get-products"
            )

            setProducts(response.data)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        producthandler()
    }, [])

    // ADD TO CART FUNCTION

    const addtocart = async (productId) => {

 
        const Token = localStorage.getItem("usertoken")

        try {

            const cartresponse = await axios.post(
                "http://localhost:5000/api/addtocart",

                {
                    productId: productId,
                    quantity: 1
                },
                {
                    headers: {
                        Authorization: `Bearer ${Token}`
                    }
                },
            )
            dispatch(addToCart(cartresponse.data.items||[]))
            console.log(cartresponse.data)

            alert("Product added to cart successfully")

        } catch (error) {

            console.log("Cart Error:", error.response?.data || error.message)

            alert("Unable to add product to cart")

        }
    }

    return (

        <div className="parent">

            {
                products.map((item) => {

                    return (

                        <div className='card' key={item._id}>

                            <div className="product">

                                <img
                                    src={`http://localhost:5000${item.image}`}
                                    width="180"
                                    height="180"
                                    alt={item.name}
                                />

                            </div>

                            <div className="details">

                                {item.name}

                                <br />

                                desc: {item.desc}

                                <div className="btn">

                                    <Link to={`/get-product/${item._id}`}>
                                        <button>
                                            Explore More
                                        </button>
                                    </Link>

                                    <button
                                        onClick={() => addtocart(item._id)}
                                    >
                                        Add to Cart
                                    </button>

                                </div>

                            </div>

                        </div>

                    )

                })
            }

        </div>
    )
}

export default Displayproducts