import { Controller, Body, Get, Param, Post, Put } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  ApiOkResponse,
  ApiCreatedResponse,
  ApiTags,
  ApiBody,
} from '@nestjs/swagger';

import { OrdersService } from './orders.service';
import { OrderDto, StatusOrderDto } from './dto/order-dto';
import { OrderCreateDto } from './dto/order-create-dto';
import { PaymentStatus } from './enums/payment-status.enum';
import { PaymentHandledResult } from './dto/payment-handled-result';
import { ProductDto } from './dto/product-dto';
import { ObjectIdValidationPipe } from '../../pipes';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private orderService: OrdersService) {}

  @Get()
  @ApiOkResponse({ description: 'Get all orders', type: [OrderDto] })
  getOrders() {
    return this.orderService.getOrders();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Get order detail by id', type: OrderDto })
  getOrder(@Param('id', ObjectIdValidationPipe) id: string) {
    return this.orderService.getOrder(id);
  }

  @Get(':id/status')
  @ApiOkResponse({
    description: 'Get order status by id',
    type: StatusOrderDto,
  })
  getOrderStatus(@Param('id', ObjectIdValidationPipe) id: string) {
    return this.orderService.getOrderStatus(id);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Create an order', type: OrderDto })
  @ApiBody({ type: OrderCreateDto })
  createOrder(@Body('products') products: ProductDto[]) {
    return this.orderService.createOrder({
      products,
    });
  }

  @Put(':id/cancel')
  @ApiOkResponse({ description: 'Cancel an order with id' })
  cancelOrder(@Param('id', ObjectIdValidationPipe) id: string) {
    return this.orderService.cancelOrder(id);
  }

  @MessagePattern({ cmd: 'payment-handled' })
  async onPaymentHandled(paymentHandledResult: PaymentHandledResult) {
    if (paymentHandledResult.paymentStatus === PaymentStatus.Confirmed) {
      await this.orderService.confirmOrder(paymentHandledResult.orderId);
    } else {
      await this.orderService.cancelOrder(paymentHandledResult.orderId);
    }
  }
}
