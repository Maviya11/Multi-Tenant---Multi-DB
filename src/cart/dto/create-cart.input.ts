import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateCartInput {
  @Field(() => Int)
  customer_id: number;

  @Field(() => Int)
  product_id: number;

  @Field(() => Int)
  quantity: number;
}
