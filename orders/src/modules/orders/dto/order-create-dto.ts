import { ApiProperty } from '@nestjs/swagger';
import { ProductDto } from './product-dto';
import { IsArray, ArrayMinSize } from 'class-validator';

export class OrderCreateDto {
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
