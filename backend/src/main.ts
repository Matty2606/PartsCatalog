import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3001;
  await app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Сервер запущен на http://localhost:${port}`);
    console.log(`📚 API доступен по адресу http://localhost:${port}/api`);
  });
}

bootstrap().catch((err) => {
  console.error('❌ Ошибка при запуске сервера:', err);
  process.exit(1);
});