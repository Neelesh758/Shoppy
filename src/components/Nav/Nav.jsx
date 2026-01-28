import React from 'react'
import { SiShopee } from "react-icons/si";
import { FaSearch } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdMenuOpen } from "react-icons/md";
import "./Nav.css"
import { Link, useLocation } from 'react-router-dom';
import {useDispatch, useSelector} from "react-redux"

function Nav() {
  let dispatch = useDispatch()
  let items=useSelector(state=>state)
  const location = useLocation()
  const getMessage = (path) => {
    switch (path) {
      case "/": return "Welcome to Shoppy – your one-stop shop!";
      case "/cart": return "Your cart is ready — don’t miss out.";
      case "/contact": return "We’d love to hear from you!";
      default: return "Shoppy — Shop Smart, Live Better!";
    }
  };
  return (
    <>
    <div className="nav">
      <div className="top-nav">
        <div className="logo">
          <span>Shoppy</span><SiShopee className='logo2'/>
        </div>
        {location.pathname==="/shop" ? (
          <form action="" className='search'>
          <input type="text" placeholder='Search Products Here'/>
          <button><FaSearch/></button>
        </form>
        ):(
          <div className="welcome-txt">
            <span className='hedermsg'>{getMessage(location.pathname)}</span>
          </div>
        )}
        <div className="cart-box">
          <Link to="/cart"><FaCartShopping /></Link>
          <span>{items.cart.length}</span>
        </div>
      </div>
      <div className="bottom-nav">
        <Link to="/"><li>Home</li></Link>
        <Link to="/shop"><li>Shop</li></Link>
        <Link to="/cart"><li>Cart</li></Link>
        <Link to="/contact"><li>Contact Us</li></Link>
      </div>
    </div>
    </>
  )
}

export default Nav