import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities';

/**
 * Сервис для работы с пользователями
 */
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  /**
   * Получить всех пользователей
   */
  async findAll() {
    return this.usersRepository.find({
      select: ['id', 'name', 'email', 'role', 'age', 'created_at'],
    });
  }

  /**
   * Получить пользователя по ID
   */
  async findOne(id: number) {
    const user = await this.usersRepository.findOne({
      where: { id },
      select: ['id', 'name', 'email', 'role', 'age', 'created_at'],
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return user;
  }

  /**
   * Получить пользователя по email
   */
  async findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }
}
