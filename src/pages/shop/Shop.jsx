import React, { useState } from 'react'
import "./Shop.css"
import { category } from '../../Category'
import Product from '../../components/Product/Product'
import { dummydata } from '../../dummydata'
import { SiShopee } from "react-icons/si";
function Shop() {
  let [cat,setCat] = useState(dummydata)
  function filterProduct(category){
      if(category==="All"){
        setCat(dummydata)
      }else{
        const updatedData = dummydata.filter((item)=>
        item.category===category
      )
      setCat(updatedData)
      }
    }
  return (
    <div className="shop">
      <div className="heading">
        <span>Shop</span>
        <SiShopee className='icon'/>
      </div>
      <div className="category-section">
              {category.map((item)=>(
              <div className="category-card" onClick={()=>{
                filterProduct(item.name)
              }}>
                <img src={item.image} alt="" />
                <span>{item.name}</span>
              </div>
            ))}
            </div>
            <div className="product-section">
        {cat.map((item)=>(
          <Product name={item.name} image={item.image} id={item.id} price={item.price} />
        ))}
      </div>
    </div>
  )
}

export default Shop