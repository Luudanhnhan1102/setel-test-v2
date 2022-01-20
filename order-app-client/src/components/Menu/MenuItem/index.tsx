import React from 'react'
import { connect } from 'react-redux'
import { createStructuredSelector } from 'reselect'

import { cartAddItem, cartRemoveItem } from '../../../store/cart/action'
import {
  selectCartItems,
  selectCartItemsCount,
} from '../../../store/cart/selector'

import AmountButton from './AmountButton'
import './styles.css'
import { IMenuItem } from '../../common/interface'

interface Props {
  menuItem: IMenuItem
  cartCount: number
  cartList: IMenuItem[]
  cartAddItem: (item: IMenuItem) => void
  cartRemoveItem: (item: IMenuItem) => void
}
const MenuItem = ({
  menuItem,
  cartCount,
  cartList,
  cartAddItem,
  cartRemoveItem,
}: Props) => {
  const handleQuantity = () => {
    let quantity = 0
    if (cartCount !== 0) {
      const foundItemInCart = cartList.find((item) => item.id === menuItem.id)
      if (foundItemInCart && foundItemInCart.quantity) {
        quantity = foundItemInCart.quantity
      }
    }
    return quantity
  }

  return (
    <div className="item">
      <img src={menuItem.img} alt="food" />
      <div className="item-head_desc">
        <p className="head_desc-name">{menuItem.name}</p>
        <p className="head_desc-info">
          <small>{menuItem.info}</small>
        </p>
      </div>
      <div className="item-foot_desc">
        <span className="foot_desc-price">${menuItem.price}</span>
        <AmountButton
          quantity={handleQuantity()}
          handleAddItem={() => cartAddItem(menuItem)}
          handleRemoveItem={() => cartRemoveItem(menuItem)}
        />
      </div>
    </div>
  )
}

const mapStateToProps = createStructuredSelector({
  cartCount: selectCartItemsCount,
  cartList: selectCartItems,
})

const mapDispatchToProps = (dispatch: any) => ({
  cartAddItem: (item: IMenuItem) => dispatch(cartAddItem(item)),
  cartRemoveItem: (item: IMenuItem) => dispatch(cartRemoveItem(item)),
})

export default connect(mapStateToProps, mapDispatchToProps)(MenuItem)
