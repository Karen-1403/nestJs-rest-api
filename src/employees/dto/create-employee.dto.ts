import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateEmployeeDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsEnum(['ADMIN', 'INTERN', 'ENGINEER'])
  role: 'ADMIN' | 'INTERN' | 'ENGINEER';
  createdAt: Date;
  updatedAt: Date;
}

// src/employees/dto/create-employee.dto.ts
// import type { Contract } from '../../prisma/contract.d.ts';
// import type { CreateInput } from '@prisma/orm-postgres/orm-client';

// This gives the exact type required by Prisma 8 to create an employee
// export type CreateEmployeeDto = CreateInput<Contract, 'Employee', 'public'>;
