import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

import { PaymentsService } from './payments.service';
import { OrderDto } from './dto/order-dto';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @MessagePattern({ cmd: 'order-created' })
  public async handlePayment(order: OrderDto): Promise<void> {
    await this.paymentsService.handlePayment(order);
  }
}
