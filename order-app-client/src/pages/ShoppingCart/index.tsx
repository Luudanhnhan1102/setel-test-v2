import React from 'react'
import { connect } from 'react-redux'
import { createStructuredSelector } from 'reselect'
import { message, Button } from 'antd'
import { useNavigate } from 'react-router'

import EmptyCart from '../../components/Cart/EmptyCart'
import Footer from '../../components/Footer'
import Header from '../../components/Header'
import Menu from '../../components/Menu'
import OrdersButton from '../../components/OrdersButton/index'
import {
  selectCartItems,
  selectCartItemsCount,
  selectCartTotal,
} from '../../store/cart/selector'
import './styles.css'
import { resetCart } from '../../store/cart/action'
import { IMenuItem } from '../../components/common/interface'
import { OrderService } from '../../services/order.service'
import { orderMessage } from '../../components/common/interface'

interface Props {
  cartCount: number
  cartList: IMenuItem[]
  cartTotal: number
  resetCart: () => void
}
const ShoppingCart = ({ cartCount, cartList, cartTotal, resetCart }: Props) => {
  const navigate = useNavigate()

  const handleCreateOrder = async () => {
    const convertCartList = cartList.map((item) => {
      return {
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.img,
      }
    })

    await OrderService.createOrder(convertCartList)
      .then(() => {
        message.success(orderMessage.CREATED)
        resetCart()
      })
      .catch((err: any) => message.error(orderMessage.ERROR))
      .finally(() => navigate('/orders'))
  }

  return (
    <>
      <Header />
      {cartCount === 0 ? (
        <EmptyCart />
      ) : (
        <div className="orders">
          <h1 className="orders-heading">Your Orders</h1>
          <div className="orders-menu">
            <Menu menuItems={cartList} />
          </div>
          <div className="orders-total">
            <h3 className="order-total" style={{ margin: '0px 10px 0px 0px' }}>
              Your Total: ${cartTotal}
            </h3>
            <Button
              type="primary"
              size="middle"
              style={{ backgroundColor: '#08c49c', borderColor: '#1890ff' }}
              onClick={handleCreateOrder}
            >
              Create Order
            </Button>
          </div>
        </div>
      )}
      <Footer />
    </>
  )
}

const mapStateToProps = createStructuredSelector({
  cartCount: selectCartItemsCount,
  cartList: selectCartItems,
  cartTotal: selectCartTotal,
})

const mapDispatchToProps = (dispatch: any) => ({
  resetCart: () => dispatch(resetCart()),
})

export default connect(mapStateToProps, mapDispatchToProps)(ShoppingCart)
