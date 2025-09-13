import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateOrderInput {
  @Field(() => Int)
  customer_id: number;

  @Field(() => Float)
  total_amount: number;

  @Field({ nullable: true })
  status?: string;
}
