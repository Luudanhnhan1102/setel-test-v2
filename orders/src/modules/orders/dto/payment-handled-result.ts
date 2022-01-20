import { ApiProperty } from '@nestjs/swagger';
import { PaymentStatus } from '../enums/payment-status.enum';
import { IsMongoId } from 'class-validator';

export class PaymentHandledResult {
  @ApiProperty()
  @IsMongoId()
  readonly orderId: string;

  @ApiProperty({
    enum: PaymentStatus,
  })
  readonly paymentStatus: PaymentStatus;
}
