import { Controller, Get, UseGuards, Request, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AdminGuard } from './auth.guard';


@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

 
  @Get()
  @UseGuards(AdminGuard)
  async findAll() {
    return this.usersService.findAll();
  }


  @Get('me')
  @UseGuards(AuthGuard)
  async getCurrentUser(@Request() req: any) {
    return this.usersService.findOne(req.user.sub);
  }

  @Get(':id')
  @UseGuards(AdminGuard)
  async findOne(@Param('id') id: number) {
    return this.usersService.findOne(id);
  }
}
