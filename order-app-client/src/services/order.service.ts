import { client } from './http-client'

export class OrderService {
  static getOrders() {
    return client.get('orders').then((res: any) => res)
  }

  static createOrder(orderData: any) {
    return client.post('orders', {
      products: orderData,
    })
  }

  static cancelOrder(orderId: string) {
    return client.put(`orders/${orderId}/cancel`)
  }
}
