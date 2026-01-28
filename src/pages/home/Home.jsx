import React, { useState } from 'react'
import Nav from '../../components/Nav/Nav'
import bg from '../../assets/bg0.gif'
import './Home.css'
import { category } from '../../Category'
import Product from '../../components/Product/Product'
import { dummydata } from '../../dummydata'

function Home() {
  let [cat,setCat] = useState(dummydata)
  function filterProduct(category){
    const updatedData = dummydata.filter((item)=>
      item.category===category
    )
    setCat(updatedData)
  }
  return (
    <div className='home'>
      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>
      <div className="category-section">
        {category.slice(0,5).map((item)=>(
        <div className="category-card" onClick={()=>{
          filterProduct(item.name)
        }}>
          <img src={item.image} alt="" />
          <span>{item.name}</span>
        </div>
      ))}
      </div>
      <h1>Trending Products</h1>
      <div className="product-section">
        {cat.slice(0,6).map((item)=>(
          <Product name={item.name} image={item.image} id={item.id} price={item.price} />
        ))}
      </div>
    </div>
  )
}

export default Home