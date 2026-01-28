import React from 'react'
import "./Product.css"
import { useDispatch } from 'react-redux'
import { addItem } from '../../redux/cartSlice'
function Product({name,image,id,price}) {
  let dispatch = useDispatch()
  return (
    <div className="product">
        <img src={image} alt="" />
      <div className="product-details">
        <span className="name">{name}</span>
        <span className="price">{price}</span>
        <button onClick={()=>{dispatch(addItem({id,name,price,image}))}}>Add +</button>
      </div>
    </div>
  )
}

export default Product