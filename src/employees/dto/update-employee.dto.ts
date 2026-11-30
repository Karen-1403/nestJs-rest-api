import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeDto } from './create-employee.dto.js';

export class UpdateEmployeeDto extends PartialType(CreateEmployeeDto) {}

// import { MutationUpdateInput } from '@prisma/orm-postgres/orm-client';
// import type { Contract } from '../../prisma/contract.d.ts';

// // This gives the exact type required by Prisma 8 to update an employee
// export type UpdateEmployeeDto = MutationUpdateInput<
//   Contract,
//   'Employee',
//   'public'
// >;
