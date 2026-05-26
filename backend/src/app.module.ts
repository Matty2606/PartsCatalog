import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { User, Part, Supplier, Category, PriceChange } from './entities';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PartsService } from './parts.service';
import { PartsController } from './parts.controller';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

/**
 * Главный модуль приложения
 */
@Module({
  imports: [
    // Загружаем переменные окружения из .env файла
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Настраиваем подключение к БД PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'parts_catalog',
      entities: [User, Part, Supplier, Category, PriceChange],
      synchronize: false, // БД уже создана через SQL скрипты
      logging: false,
    }),

    // Регистрируем сущности
    TypeOrmModule.forFeature([User, Part, Supplier, Category, PriceChange]),

    // JWT токен (подпись и срок действия)
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController, PartsController, UsersController],
  providers: [AuthService, PartsService, UsersService],
})
export class AppModule {}
