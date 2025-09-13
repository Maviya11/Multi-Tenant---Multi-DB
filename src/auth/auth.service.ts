// auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerInput } from './dto/create-customer.input';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async signup(input: CreateCustomerInput) {
    const customer = await this.prisma.customer.create({
      data: input,
    });
    return customer;
  }

  async signin(email: string, password: string) {
    const customer = await this.prisma.customer.findUnique({
      where: { email },
    });
    if (!customer) return null;
    if (customer.password !== password) return null;
    return customer;
  }
}
