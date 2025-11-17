import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Render,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './createuser.dto';
import { UpdateUserDto } from './updateuser.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return { message: this.appService.getHello() };
  }

  @Get('users')
  getUsers() {
    return this.appService.getUsers();
  }

  @Get('users/:id')
  getUser(@Param('id') id: string) {
    return this.appService.getUser(parseInt(id));
  }

  @Delete('users/:id')
  async deleteUser(@Param('id') id: string) {
    try {
      return await this.appService.deleteUser(parseInt(id));
    } catch {
      throw new NotFoundException('No such user');
    }
  }

  @Post('users')
  newUser(@Body() user: CreateUserDto) {
    return this.appService.addUser(user);
  }

  @Patch('users/:id')
  async updateUser(@Body() user: UpdateUserDto, @Param('id') id: string) {
    try {
      return await this.appService.updateUser(user, parseInt(id));
    } catch {
      throw new NotFoundException('No such user');
    }
  }
}
