import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Customer } from '../../auth/models/customer.model';
import { Product } from '../../products/models/product.model';

@ObjectType()
export class Cart {
  @Field(() => Int)
  cart_id: number;

  @Field(() => Customer)
  customer: Customer;

  @Field(() => Product)
  product: Product;

  @Field(() => Int)
  quantity: number;

  @Field()
  created_at: Date;
}
