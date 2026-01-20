import React from 'react'
import ProductDetails from './ProductDetails.jsx'
const Productitem = ({product}) => {
    // console.log(props)

    // let{product}= props
    //  console.log(product)
    
    
  return (
    <div>
      <h1>Dispaying Product Item</h1>
      {/* <section>
        <h3>{product.name}</h3>
        <p>{product.price}</p>
        <p>{product.description}</p>
      </section> */}
      <ProductDetails
   
       
       deepdescription={product.description}
      />
          
    </div>
  )
}

export default Productitem;
