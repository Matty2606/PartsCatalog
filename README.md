# PartsCatalog

Полный проект клиент-серверного веб-приложения на тему «Каталог технических деталей». 

## Структура проекта

- `/backend` — NestJS сервер с TypeORM и PostgreSQL
- `/frontend` — React приложение на TypeScript
- `/database` — SQL-скрипты для создания схемы, функций, процедур и начальных данных

## Установка

1. Установите PostgreSQL.
2. Создайте базу данных, например `partscatalog`.
3. Скопируйте `.env.example` в `backend/.env` и настройте параметры подключения.

## Запуск backend

```powershell
cd backend
npm install
npm run start:dev
```

Сервер будет доступен на `http://localhost:3001/api`.

## Запуск frontend

```powershell
cd frontend
npm install
npm run dev
```

Приложение откроется на `http://localhost:3000`.

## Важно

- JWT токен хранится на клиенте в `localStorage`.
- Тема и избранное детали сохраняются в `localStorage`.
- Все эндпоинты возвращают JSON.
Открой сайт http://localhost:5173

Нажми Вход

Введи:

Email: admin@parts.ru

Пароль: admin123

Нажми Войти