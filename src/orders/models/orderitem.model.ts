import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Order } from './order.model';
import { Product } from '../../products/models/product.model';

@ObjectType()
export class OrderItem {
  @Field(() => Int)
  order_item_id: number;

  @Field(() => Order)
  order: Order;

  @Field(() => Product)
  product: Product;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  price: number;
}
