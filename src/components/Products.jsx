import React from 'react'
import ProductItem from './ProductItem';
import productData from './productData';

const Products = (props) => {
    
    
  return (
    <div className="grid grid-cols-3 gap-10 mb8"> 
        {productData.map((product) =>(
            <ProductItem key={product.id} product={product} cart={props.cart} setCart={props.setCart} total={props.total} />
        ))}
    </div>
  )
}

export default Products