import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get() // Get /users or /users?role=value
  findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    return this.usersService.findAll(role);
  }

  @Get(':id') // Get /users/:id
  findOne(@Param('id') id: string) {
    //return this.usersService.findOne(Number(id));

    //return this.usersService.findOne(parseInt(id, 10)); // Using parseInt() to convert the string id to a number

    return this.usersService.findOne(+id); // Using the unary plus operator to convert the string id to a number
  }

  @Post() // Post /users
  create(
    @Body()
    user: {
      name: string;
      email: string;
      role: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    return this.usersService.create(user);
  }

  @Patch(':id') // Patch /users/:id
  update(
    @Param('id') id: string,
    @Body()
    userUpdate: {
      name?: string;
      email?: string;
      role?: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    return this.usersService.update(userUpdate, +id);
  }

  @Delete(':id') // Delete /users/:id
  delete(@Param('id') id: string) {
    return this.usersService.delete(+id);
  }
}
