import { Controller, Get, UseGuards, Request, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard, AdminGuard } from './auth.guard';

/**
 * Контроллер для работы с пользователями
 */
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  /**
   * GET /users - Получить всех пользователей (только админ)
   */
  @Get()
  @UseGuards(AdminGuard)
  async findAll() {
    return this.usersService.findAll();
  }

  /**
   * GET /users/me - Получить текущего пользователя
   */
  @Get('me')
  @UseGuards(AuthGuard)
  async getCurrentUser(@Request() req: any) {
    return this.usersService.findOne(req.user.sub);
  }

  /**
   * GET /users/:id - Получить пользователя по ID (только админ)
   */
  @Get(':id')
  @UseGuards(AdminGuard)
  async findOne(@Param('id') id: number) {
    return this.usersService.findOne(id);
  }
}
