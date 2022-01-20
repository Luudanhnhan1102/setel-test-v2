import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';

import { OrderStatus } from './enums/order-status.enum';
import { OrdersService } from './orders.service';
import { MessagesService } from '../messages/messages.service';
import { Order } from './schemas/order.schema';

describe('OrdersService', () => {
  let module: TestingModule;
  let ordersService: OrdersService;

  const messagesService = {
    publishMessages() {},
  };

  const orderModel = {
    findById() {},
    findByIdAndUpdate() {},
  };

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [
        OrdersService,
        MessagesService,
        ConfigService,
        {
          provide: getModelToken(Order.name),
          useValue: Model,
        },
      ],
    })
      .overrideProvider(MessagesService)
      .useValue(messagesService)
      .overrideProvider(getModelToken(Order.name))
      .useValue(orderModel)
      .compile();

    ordersService = module.get<OrdersService>(OrdersService);
  });

  describe('getOrder', () => {
    const order = {
      id: '61dd5191baf8fd2b43d26232',
      status: OrderStatus.Created,
    };

    beforeEach(() => {
      jest.spyOn(orderModel, 'findById').mockImplementation(() => order);
    });

    it('should return founded order', async () => {
      const foundedOrder = await ordersService.getOrder(
        '61dd5191baf8fd2b43d26232',
      );
      expect(foundedOrder).toBe(order);
    });
  });

  describe('cancelOrder', () => {
    beforeEach(() => {
      jest.spyOn(orderModel, 'findByIdAndUpdate');
    });

    it('should update the status of the order to `cancelled`', async () => {
      await ordersService.cancelOrder('61dd5191baf8fd2b43d26232');
      expect(orderModel.findByIdAndUpdate).toHaveBeenCalledWith(
        '61dd5191baf8fd2b43d26232',
        { status: OrderStatus.Cancelled },
      );
    });
  });

  describe('confirmOrder', () => {
    beforeEach(() => {
      jest.spyOn(orderModel, 'findByIdAndUpdate');
    });

    it('should update the status of the order to `confirmed`', async () => {
      await ordersService.confirmOrder('61dd5191baf8fd2b43d26232');
      expect(orderModel.findByIdAndUpdate).toHaveBeenCalledWith(
        '61dd5191baf8fd2b43d26232',
        { status: OrderStatus.Confirmed },
      );
    });
  });
});
