import { Test, TestingModule } from '@nestjs/testing';

import { OrderStatus } from './enums/order-status.enum';
import { PaymentStatus } from './enums/payment-status.enum';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

describe('OrdersController', () => {
  let module: TestingModule;
  let ordersController: OrdersController;

  const ordersService = {
    getOrder() {},
    createOrder() {},
    confirmOrder() {},
    cancelOrder() {},
  };

  beforeAll(async () => {
    module = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [OrdersService],
    })
      .overrideProvider(OrdersService)
      .useValue(ordersService)
      .compile();

    ordersController = module.get<OrdersController>(OrdersController);
  });

  describe('createOrder', () => {
    const exampleCreateValue = {
      status: 'created',
      products: [
        {
          name: 'Nike',
          quantity: 1,
          price: 250,
          image:
            'https://cdn.voh.com.vn/voh/Image/2022/01/07/viet-nam-vuot-trung-quoc-tro-thanh-noi-san-xuat-giay-nike-lon-nhat-the-gioi-voh.jpg',
        },
      ],
    };

    beforeEach(() => {
      const createOrderResult = {
        status: 'created',
        products: [
          {
            name: 'Nike',
            quantity: 1,
            price: 250,
            image:
              'https://cdn.voh.com.vn/voh/Image/2022/01/07/viet-nam-vuot-trung-quoc-tro-thanh-noi-san-xuat-giay-nike-lon-nhat-the-gioi-voh.jpg',
          },
        ],
      };
      jest
        .spyOn(ordersService, 'createOrder')
        .mockImplementation(() => createOrderResult);
    });

    it('should create an order', async () => {
      await ordersController.createOrder(exampleCreateValue.products);
      expect(ordersService.createOrder).toHaveBeenCalled();
    });

    it('should return created order', async () => {
      const result = await ordersController.createOrder(
        exampleCreateValue.products,
      );
      expect(result).toEqual({
        status: 'created',
        products: [
          {
            name: 'Nike',
            quantity: 1,
            price: 250,
            image:
              'https://cdn.voh.com.vn/voh/Image/2022/01/07/viet-nam-vuot-trung-quoc-tro-thanh-noi-san-xuat-giay-nike-lon-nhat-the-gioi-voh.jpg',
          },
        ],
      });
    });
  });

  describe('cancelOrder', () => {
    const getOrderResult = {
      id: '61dd5191baf8fd2b43d26232',
      status: OrderStatus.Created,
      address: 'ha noi',
      contact: 1,
      customerName: 'Nhan',
    };

    it('should cancel an order if order exists', async () => {
      jest
        .spyOn(ordersService, 'getOrder')
        .mockImplementation(() => getOrderResult);
      jest.spyOn(ordersService, 'cancelOrder');

      await ordersController.cancelOrder('61dd5191baf8fd2b43d26232');
      expect(ordersService.cancelOrder).toHaveBeenCalledWith(
        '61dd5191baf8fd2b43d26232',
      );
    });
  });

  describe('onPaymentHandled', () => {
    it('should confirm order if it was confirmed', async () => {
      jest.spyOn(ordersService, 'confirmOrder');

      await ordersController.onPaymentHandled({
        orderId: '61dd5191baf8fd2b43d26232',
        paymentStatus: PaymentStatus.Confirmed,
      });

      expect(ordersService.confirmOrder).toHaveBeenCalledWith(
        '61dd5191baf8fd2b43d26232',
      );
    });

    it('should cancel order if it was cancelled', async () => {
      jest.spyOn(ordersService, 'cancelOrder');

      await ordersController.onPaymentHandled({
        orderId: '61dd5191baf8fd2b43d26232',
        paymentStatus: PaymentStatus.Cancelled,
      });

      expect(ordersService.cancelOrder).toHaveBeenCalledWith(
        '61dd5191baf8fd2b43d26232',
      );
    });
  });
});
