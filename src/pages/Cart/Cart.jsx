import React from 'react'
import imgage from "../../assets/emptycart.png"
import "./Cart.css"
import CartCard from '../../components/CartCard/CartCard'
import { useSelector } from 'react-redux'
function Cart() {
  let items = useSelector(state=>state)
  console.log(items)

  return (
    <div className="cart">
      {items.cart.length<=0?<div className='empty-cart'>
        <img src={imgage} alt="" />
        <h1>Empty Cart</h1>
      </div>:
      <div className='cartCard-section'>
        {items.cart.map((item)=>(
          <CartCard  name={item.name} price={item.price} image={item.image} id={item.id}/>
          
        ))}
      </div>
      
      }
      
    </div>
  )
}

export default Cart