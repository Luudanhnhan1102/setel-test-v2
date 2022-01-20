import { IsMongoId, IsNotEmpty } from 'class-validator';

export class OrderDto {
  @IsMongoId()
  @IsNotEmpty()
  readonly orderId: string;
}
