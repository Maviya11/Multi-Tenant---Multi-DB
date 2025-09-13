import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Customer } from '../../auth/models/customer.model';
import { OrderItem } from './orderitem.model';

@ObjectType()
export class Order {
  @Field(() => Int)
  order_id: number;

  @Field(() => Customer)
  customer: Customer;

  @Field(() => Float)
  total_amount: number;

  @Field()
  status: string;

  @Field()
  created_at: Date;

  @Field(() => [OrderItem])
  orderItems: OrderItem[];
}
