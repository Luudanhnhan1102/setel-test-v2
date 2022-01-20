import { ApiProperty, OmitType } from '@nestjs/swagger';
import { ProductDto } from './product-dto';
import { IsArray, ArrayMinSize } from 'class-validator';
import { OrderStatus } from '../enums/order-status.enum';

export class OrderDto {
  @ApiProperty({
    enum: OrderStatus,
  })
  readonly status: OrderStatus;

  @ApiProperty({
    type: [ProductDto],
    description: 'products of order',
    example: [
      {
        name: 'Tigela smoothie',
        quantity: 1,
        price: 98,
        image: '/images/smoothie2.png',
      },
    ],
  })
  @IsArray()
  @ArrayMinSize(1)
  readonly products: ProductDto[];
}

export class StatusOrderDto extends OmitType(OrderDto, ['products'] as const) {}
