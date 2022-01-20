import { createSelector } from 'reselect'

import { IMenuItem } from '../../components/common/interface'

const selectCart = (state: any) => state.cart

export const selectCartItems = createSelector(
  [selectCart],
  (cart) => cart.cartItems
)

export const selectCartItemsCount = createSelector(
  [selectCartItems, selectCartItems],
  (cartItems) =>
    cartItems.reduce((accumulatedQuantity: number, cartItem: IMenuItem) => {
      return cartItem?.quantity && accumulatedQuantity + cartItem?.quantity
    }, 0)
)

export const selectCartTotal = createSelector([selectCartItems], (cartItems) =>
  cartItems.reduce((accumulatedQuantity: number, cartItem: IMenuItem) => {
    return (
      cartItem?.quantity &&
      accumulatedQuantity + cartItem?.quantity * cartItem.price
    )
  }, 0)
)
