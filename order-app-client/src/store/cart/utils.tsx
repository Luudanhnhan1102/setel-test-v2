import { IMenuItem } from '../../components/common/interface'

export const addItemToCart = (
  cartItems: IMenuItem[],
  newItemAdded: IMenuItem
) => {
  const existingCartItem = cartItems.find(
    (cartItem: IMenuItem) => cartItem.id === newItemAdded.id
  )

  if (existingCartItem) {
    return cartItems.map((cartItem: IMenuItem) =>
      cartItem.quantity && cartItem.id === newItemAdded.id
        ? { ...cartItem, quantity: cartItem.quantity + 1 }
        : cartItem
    )
  }

  return [...cartItems, { ...newItemAdded, quantity: 1 }]
}

export const removeItemFromCart = (
  cartItems: IMenuItem[],
  itemRemoved: IMenuItem
) => {
  const existingCartItem = cartItems.find(
    (cartItem: IMenuItem) => cartItem.id === itemRemoved.id
  )

  if (existingCartItem?.quantity === 1) {
    return cartItems.filter(
      (cartItem: IMenuItem) => cartItem.id !== itemRemoved.id
    )
  }

  return cartItems.map((cartItem: IMenuItem) =>
    cartItem.quantity && cartItem.id === itemRemoved.id
      ? { ...cartItem, quantity: cartItem.quantity - 1 }
      : cartItem
  )
}
