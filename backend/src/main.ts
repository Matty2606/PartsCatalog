import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Точка входа приложения
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS разрешён для всех источников (для разработки)
  app.enableCors();

  // Установим глобальный префикс /api
  app.setGlobalPrefix('api');

  // Запускаем сервер на порту 3001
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