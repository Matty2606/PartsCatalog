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

@Module({
  imports: [

    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'parts_catalog',
      entities: [User, Part, Supplier, Category, PriceChange],
      synchronize: false,
      logging: false,
    }),

    TypeOrmModule.forFeature([User, Part, Supplier, Category, PriceChange]),

    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController, PartsController, UsersController],
  providers: [AuthService, PartsService, UsersService],
})
export class AppModule {}
