import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

import { OrderStatus } from '../enums/order-status.enum';
import { ProductDto } from '../dto/product-dto';

export type OrderDocument = Order & Document;

@Schema({
  timestamps: true,
})
export class Order {
  @Prop()
  id: string;

  @Prop({
    enum: OrderStatus,
    default: OrderStatus.Created,
  })
  status: OrderStatus;

  @Prop({
    type: [
      {
        name: { type: String },
        quantity: { type: Number },
        price: { type: Number },
        image: { type: String },
      },
    ],
  })
  products: ProductDto[];
}

export const OrderSchema = SchemaFactory.createForClass(Order);
