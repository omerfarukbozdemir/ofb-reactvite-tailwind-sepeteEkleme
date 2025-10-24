import React from 'react'

const ProductItem = ({product, cart,setCart}) => {

  const findProduct = cart.find((item) => item.id === product.id);
  const addToCart = (product) =>{
    setCart([...cart, product]);

  }
  return (
    <div className="border p-4 m-2 rounded-lg shadow-lg">
        <img src={product.image} alt="" className="w-full h-48 object-cover rounded-t-lg"/>
        <div>
            <h2 className="text-xl font-semibold ">{product.name}</h2>
            <p className="text-gray-500 my-2">{product.price} TL</p>
            <button disabled={findProduct} className={`bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full ${findProduct && "opacity-50 cursor-no-drop"}`} onClick={()=>addToCart(product)}>
                Sepete Ekle
            </button>
        </div>
    </div>
  )
}

export default ProductItem