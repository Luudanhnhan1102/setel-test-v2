import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { Navigate, BrowserRouter, Route, Routes } from 'react-router-dom'

import './App.css'
import Home from './pages/Home/index'
import ShoppingCart from './pages/ShoppingCart/index'
import OrderList from './pages/OrderList/index'

function App() {
  return (
    <div className="container">
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="cart" element={<ShoppingCart />} />
          <Route path="orders" element={<OrderList />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
