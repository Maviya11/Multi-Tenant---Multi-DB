// auth/auth.resolver.ts
import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { CreateCustomerInput } from './dto/create-customer.input';
import { Customer } from './models/customer.model';

@Resolver(() => Customer)
export class AuthResolver {
  constructor(private authService: AuthService) {}

  @Mutation(() => Customer)
  async signup(@Args('input') input: CreateCustomerInput) {
    return this.authService.signup(input);
  }

  @Mutation(() => Customer)
  async signin(
    @Args('email') email: string,
    @Args('password') password: string,
  ) {
    return this.authService.signin(email, password);
  }
}
