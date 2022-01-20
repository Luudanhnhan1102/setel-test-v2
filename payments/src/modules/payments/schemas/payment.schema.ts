import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { PaymentStatus } from '../enums/payment-status.enum';

export type PaymentDocument = Payment & Document;

@Schema({
  timestamps: true,
})
export class Payment {
  @Prop()
  orderId: string;

  @Prop({
    enum: PaymentStatus,
  })
  paymentStatus: PaymentStatus;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
