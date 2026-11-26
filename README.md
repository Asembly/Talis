# talis

Трекер задач с геймификацией: закрываешь задачи — получаешь опыт, растут пять навыков (Тело, Ум,
Дело, Воля, Связи), открываются достижения. Есть лидерборд, помодоро и учёт времени по задачам.

Один и тот же код работает как веб-сайт и как десктопное приложение на Electron.

![talis](docs/banner.svg)

## Возможности

- **Задачи** — дедлайн, сложность, теги, привязка к одной из пяти граней; фильтры по статусу, сложности и грани.
- **Опыт и уровни** — опыт начисляется за завершение задачи и время в сессии, уровень растёт с порогом ×1.2.
- **Сессии времени** — таймер по задаче, который переживает перезагрузку страницы и повторный вход; история у каждого своя.
- **Достижения** — открываются по задачам, сессиям и уровню; у каждой видно, сколько осталось.
- **Лидерборд** — общий рейтинг по уровню, подгружается постранично.
- **Помодоро** — таймер с пресетами 15/25/50, счётчиком помидоров и привязкой к задаче.
- **Темы** — три штуки, переключаются на лету и меняют не только цвета, но и форму, шрифты и анимации.
- **Профиль** — аватар с загрузкой файла, уровень и опыт.

## Стек

| Слой | Что используется |
|---|---|
| Frontend | React 18, Zustand, Tailwind CSS, Vite 5, React Router; Electron 33 для десктопа |
| Backend | Java 17, Spring Boot 4, Spring Security + JWT, JPA/Hibernate, Flyway, PostgreSQL 16, MapStruct |
| Инфраструктура | Docker Compose: Postgres, backend, nginx |

## Быстрый старт

Нужен только Docker.

```bash
git clone https://github.com/Asembly/Talis.git
cd Talis 
cp .env.example .env     # и обязательно поменяйте JWT_SECRET_KEY
docker compose up --build -d
```

Через минуту:

- интерфейс — http://localhost:5173
- API — http://localhost:8080/api/v1
- Swagger UI — http://localhost:8080/api/v1/swagger-ui/index.html

Схему БД создаёт Flyway при старте, руками ничего накатывать не нужно.

Остановить: `docker compose down`. Остановить и стереть данные: `docker compose down -v`.

## Локальная разработка

Понадобятся JDK 17, Node 20 и Docker.

**1. База**

```bash
docker compose up -d db
```

**2. Backend** — читает `../.env` из корня репозитория, поэтому запускать из `backend/`:

```bash
cd backend
./mvnw spring-boot:run
```

**3. Frontend**

```bash
cd frontend
npm ci
cp .env.example .env     # VITE_API_URL=http://localhost:8080/api/v1
npm run dev:web          # сайт на http://localhost:5173
```

Десктопный режим: `npm run dev` в `frontend/` откроет окно Electron. Сборка — `npm run build`,
запуск собранного — `npm start`.

## Переменные окружения

Все значения лежат в `.env` в корне (шаблон — [.env.example](.env.example)).

| Переменная | Что это | Пример |
|---|---|---|
| `BASE_URL` | адрес API, вшивается во фронтенд при сборке | `/api/v1` |
| `WEB_PORT` | порт, на котором открывается интерфейс | `5173` |
| `API_ADDRESS` / `API_PORT` | адрес и порт backend | `0.0.0.0` / `8080` |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD` | доступы к Postgres | `db`, `postgres`, `postgres` |
| `DB_PORT` | порт базы на хосте | `5432` |
| `JWT_SECRET_KEY` | ключ подписи токенов, минимум 32 символа | — |
| `JWT_EXPIRATION` | время жизни access-токена, мс | `86400000` |
| `JWT_TOKEN_EXPIRATION` | время жизни refresh-токена, мс | `604800000` |

## Структура

```
backend/            Spring Boot API
  src/main/java/    контроллеры, сервисы, репозитории
  src/main/resources/db/migration/   Flyway-миграции
frontend/           React SPA + Electron
  src/config/themes.js   темы и токены дизайна
  electron/main.js       точка входа Electron
docs/               изображения для README
docker-compose.yml
.env.example
```

## Темы

Тема — это объект в [frontend/src/config/themes.js](frontend/src/config/themes.js): семь групп
токенов (цвета, типографика, форма, сетка, размеры контролов, анимация, эффекты). Все они пишутся
CSS-переменными на `<html>`, поэтому компоненты не знают о конкретной палитре, а новая тема — это
ещё один объект в конфиге.

![Три темы](docs/themes.svg)

- **Ember** — графит и лиловый, по умолчанию.
- **Pick Me** — светлая розовая, крупные радиусы и мягкая тень.
- **Toon** — мультяшная: жирный контур, жёсткая смещённая тень, тёплая палитра.

## API

Все эндпоинты живут под `/api/v1`, авторизация — JWT в заголовке `Authorization: Bearer <token>`.
Описание и ручные запросы — в Swagger UI, он поднят вместе с backend.

## Лицензия

Не задана.
