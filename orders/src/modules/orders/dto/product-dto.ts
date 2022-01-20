import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  IsPositive,
  IsInt,
  IsString,
  Min,
  IsNotEmpty,
} from 'class-validator';

export class ProductDto {
  @ApiProperty({
    type: String,
    description: 'The name of product',
    example: 'Tigela smoothie',
  })
  @IsString()
  @IsOptional()
  readonly name: string;

  @ApiProperty({
    type: Number,
    description: 'The quantity of product',
    example: 1,
  })
  @IsPositive()
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  readonly quantity: number;

  @ApiProperty({
    type: Number,
    description: 'The price of product',
    example: 98,
  })
  @IsPositive()
  @IsInt()
  @IsNotEmpty()
  readonly price: number;

  @ApiProperty({
    type: String,
    description: 'The image of product',
    example: '/images/smoothie2.png',
  })
  @IsString()
  @IsOptional()
  readonly image: string;
}
