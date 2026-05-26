import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities';
import { RegisterDto, LoginDto } from './dtos';

/**
 * Сервис аутентификации
 */
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  /**
   * Регистрация нового пользователя
   */
  async register(registerDto: RegisterDto) {
    const { name, email, password, age } = registerDto;

    // Проверяем, существует ли уже пользователь с таким email
    const existingUser = await this.usersRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Пользователь с этим email уже существует');
    }

    // Хешируем пароль
    const password_hash = await bcrypt.hash(password, 10);

    // Создаём нового пользователя
    const user = this.usersRepository.create({
      name,
      email,
      password_hash,
      age,
      role: 'user',
    });

    await this.usersRepository.save(user);

    return this.generateToken(user);
  }

  /**
   * Вход пользователя
   */
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Находим пользователя по email
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    // Проверяем пароль
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    return this.generateToken(user);
  }

  /**
   * Генерирует JWT токен
   */
  private generateToken(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  }

  /**
   * Проверяет токен и возвращает данные пользователя
   */
  async validateToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('Невалидный токен');
    }
  }
}
