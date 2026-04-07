import React, { useContext, useEffect, useState } from 'react'
import { Auth } from '../context/AuthContext'
import axios from 'axios'

const Cart = () => {
  let {user} = useContext(Auth)
  let [allCart , setAllCart] = useState([])

  useEffect(()=>{
       let getCart = async()=>{
           let result = await axios.get(`http://localhost:3000/cart?userId=${user.id}`)
           setAllCart(result.data)
       }
       getCart()
  } , [user.id])

  console.log(allCart);
  return (
    <div>

    </div>
  )
}

export default Cart