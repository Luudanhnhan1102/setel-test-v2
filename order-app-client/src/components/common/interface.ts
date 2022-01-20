export interface IMenuItem {
  id: number
  name: string
  info: string
  price: number
  img: string
  quantity?: number
}

export const orderMessage = {
  CREATED: 'Your order has been created!',
  CANCELED: 'Your order has been successfully canceled',
  ERROR: 'Something went wrong',
  SERVER_ERROR: 'Cannot connect to the server!',
}
