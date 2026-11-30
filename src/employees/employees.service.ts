import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class EmployeesService {
  constructor(private readonly databaseService: DatabaseService) {}
  async create(createEmployeeDto: CreateEmployeeDto) {
    return this.databaseService.prisma.orm.public.Employee.create(
      createEmployeeDto,
    );
  }

  async findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    if (role)
      return this.databaseService.prisma.orm.public.Employee.where({
        role,
      }).all();
    return this.databaseService.prisma.orm.public.Employee.where({}).all();
  }

  async findOne(id: number) {
    return this.databaseService.prisma.orm.public.Employee.whereUnique({
      id,
    }).firstOrThrow();
  }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    return this.databaseService.prisma.orm.public.Employee.where({
      id: id,
    }).update(updateEmployeeDto);
  }

  async remove(id: number) {
    return this.databaseService.prisma.orm.public.Employee.where({
      id,
    }).delete();
  }
}
