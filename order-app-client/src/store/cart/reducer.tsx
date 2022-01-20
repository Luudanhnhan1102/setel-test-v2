import { CartActionTypes } from './action'
import { addItemToCart, removeItemFromCart } from './utils'
import { IMenuItem } from '../../components/common/interface'

const initialState = {
  cartItems: [],
}

const cartReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case CartActionTypes.CART_ADD_ITEM:
      return {
        ...state,
        cartItems: addItemToCart(state.cartItems, action.payload),
      }

    case CartActionTypes.CART_REMOVE_ITEM:
      return {
        ...state,
        cartItems: removeItemFromCart(state.cartItems, action.payload),
      }

    case CartActionTypes.CART_CLEAR_ITEM:
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (cartItem: IMenuItem) => cartItem.id !== action.payload.id
        ),
      }
    case CartActionTypes.RESET_CART:
      return initialState

    default:
      return state
  }
}

export default cartReducer
