import React from 'react'
import PropTypes from 'prop-types'
import { UserContext } from '../App'


const ProductDetails = ({deepname="No Name Provided", deepprice=0, deepdescription="No Description Provided"    }) => {
  
  let {user} = React.useContext(UserContext)

  return (
    <section>
      <article>
        <h1>UserName : {user.uName}</h1>
      </article>
       <h3>{deepname}</h3>
       <p>{deepprice}</p>
       <p>{deepdescription}</p>
    </section>
  )
}

export default ProductDetails

ProductDetails.PropTypes={
    deepname:PropTypes.string.isRequired,
    deepprice:PropTypes.number.isRequired,
    deepdescription:PropTypes.string.isRequired
}