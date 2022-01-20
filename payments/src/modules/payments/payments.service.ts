import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { PaymentStatus } from './enums/payment-status.enum';
import { Payment, PaymentDocument } from './schemas/payment.schema';
import { OrderDto } from './dto/order-dto';
import { MessagesService } from '../messages/messages.service';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(Payment.name)
    private readonly paymentModel: Model<PaymentDocument>,
    private readonly messagesService: MessagesService,
  ) {}

  async handlePayment(order: OrderDto): Promise<void> {
    const paymentStatus =
      Math.random() > 0.5 ? PaymentStatus.Confirmed : PaymentStatus.Cancelled;
    await this.messagesService.publishMessages('payment-handled', {
      orderId: order.orderId,
      paymentStatus: paymentStatus,
    });

    this.savePayment({
      orderId: order.orderId,
      paymentStatus: paymentStatus,
    });
  }

  async savePayment(data): Promise<Payment> {
    return await this.paymentModel.create(data);
  }
}
