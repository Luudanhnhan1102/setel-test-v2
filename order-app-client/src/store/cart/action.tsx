import { IMenuItem } from '../../components/common/interface'

export const CartActionTypes = {
  CART_ADD_ITEM: 'CART_ADD_ITEM',
  CART_REMOVE_ITEM: 'CART_REMOVE_ITEM',
  CART_CLEAR_ITEM: 'CART_CLEAR_ITEM',
  RESET_CART: 'RESET_CART',
}

export const cartAddItem = (item: IMenuItem) => ({
  type: CartActionTypes.CART_ADD_ITEM,
  payload: item,
})

export const cartRemoveItem = (item: IMenuItem) => ({
  type: CartActionTypes.CART_REMOVE_ITEM,
  payload: item,
})

export const cartClearItem = (item: IMenuItem) => ({
  type: CartActionTypes.CART_CLEAR_ITEM,
  payload: item,
})

export const resetCart = () => ({
  type: CartActionTypes.RESET_CART,
})
