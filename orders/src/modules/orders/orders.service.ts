import {
  Injectable,
  HttpException,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';

import { Order, OrderDocument } from './schemas/order.schema';
import { OrderStatus } from './enums/order-status.enum';
import { MessagesService } from '../messages/messages.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<OrderDocument>,
    private readonly messagesService: MessagesService,
    private readonly configService: ConfigService,
  ) {}

  async getOrders(): Promise<Order[]> {
    return this.orderModel.find().exec();
  }

  async getOrder(id: string): Promise<Order> {
    return this.orderModel.findById(id);
  }

  async getOrderStatus(id: string) {
    const order = await this.getOrder(id);

    if (!order) throw new NotFoundException('ORDER NOT FOUND');

    return {
      status: order.status,
    };
  }

  async createOrder(data): Promise<Order> {
    const order = await this.orderModel.create(data);

    await this.messagesService.publishMessages('order-created', {
      orderId: order.get('_id').toString(),
    });
    return order;
  }

  async confirmOrder(id: string): Promise<void> {
    await this.updateOrderStatus(id, OrderStatus.Confirmed);
  }

  async cancelOrder(id: string): Promise<void> {
    const order = await this.getOrder(id);

    if (!order) {
      throw new NotFoundException('ORDER NOT FOUND');
    } else {
      if (order.status === OrderStatus.Delivered) {
        throw new HttpException(
          'Can not cancel delivered order',
          HttpStatus.BAD_REQUEST,
        );
      } else if (order.status === OrderStatus.Cancelled) {
        throw new HttpException(
          'Order has been cancelled already',
          HttpStatus.BAD_REQUEST,
        );
      }
    }

    await this.updateOrderStatus(id, OrderStatus.Cancelled);
  }

  async updateOrderStatus(id: string, status: OrderStatus): Promise<void> {
    await this.orderModel.findByIdAndUpdate(id, { status });
  }

  @Interval(15000)
  async deliver(): Promise<void> {
    const timeDiff =
      new Date().getTime() -
      this.configService.get('TIME_DILIVERY_AFTER_CONFIRM');

    const ordersNotDeliveried = await this.orderModel.find({
      createdAt: { $lte: new Date(timeDiff) },
      status: OrderStatus.Confirmed,
    });

    if (ordersNotDeliveried.length === 0) {
      return;
    } else {
      const ids = ordersNotDeliveried.map((item) => item._id);

      await this.orderModel.updateMany(
        {
          _id: ids,
        },
        {
          $set: {
            status: OrderStatus.Delivered,
          },
        },
      );
    }
  }
}
