import React from 'react'
import { useState } from 'react'
import Productitem from './Productitem.jsx'
const shop = () => {
    let [product,setproduct] = useState({name:"iphone",price:999,description:"8GB RAM with 128GB"})
  return (
    <div>
      <h1> Welcome to my shop</h1>
      <Productitem product={product}/>
    </div>
  )
}

export default shop;
