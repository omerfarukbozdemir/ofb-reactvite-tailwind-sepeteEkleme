import { useState } from 'react';
import React from 'react'
import Header from './components/Header'
import Products from './components/Products'
import Cart from './components/Cart'


import './App.css'

function App() {
  const [cart, setCart] = useState([]);
  const emptyCart =() =>{
    setCart([]);
  }
  

  return (
   <div className="App container mx-auto p-4 ">
    <Header cart={cart} />
    <Products cart={cart} setCart={setCart} />
    {cart.length > 0 && <Cart cart={cart} emptyCart={emptyCart} />}
   </div>
  )
}

export default App
