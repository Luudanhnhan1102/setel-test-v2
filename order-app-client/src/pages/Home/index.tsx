import React from 'react'

import CartButton from '../../components/Cart/CartButton/index'
import OrdersButton from '../../components/OrdersButton/index'
import Header from '../../components/Header/index'
import Footer from '../../components/Footer/index'
import Menu from '../../components/Menu/index'
import { menuItems } from '../../components/common/mockData'

const Home = () => {
  return (
    <div>
      <Header />
      <Menu menuItems={menuItems} />
      <Footer />
      <CartButton />
      <OrdersButton />
    </div>
  )
}

export default Home
