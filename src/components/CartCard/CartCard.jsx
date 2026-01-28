import React from 'react'
import "./CartCard.css"
import { MdDeleteForever } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { removeItem } from '../../redux/cartSlice';

// import image1 from "../../assets/image1.jpg"
function CartCard({name,price,image,id}) {
  let dispatch = useDispatch(state=>state)
  return (
    <div className="CartCard">
      <div className="left-card">
        <div className="img-sec">
          <img src={image} alt="" />
        </div>
        <div className="name-price">
          <span>{name}</span>
          <span>Rs - {price}/-</span>
        </div>
      </div>
      <div className="right-card">
        <button onClick={()=> {dispatch(removeItem(id))}}>Remove <MdDeleteForever /></button>
      </div>
    </div>
  )
}

export default CartCard