import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateOrderItemInput {
  @Field(() => Int)
  order_id: number;

  @Field(() => Int)
  product_id: number;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  price: number;
}
