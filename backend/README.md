# BuildControl Backend

Node.js REST API for construction management platform.

## Stack

- Node.js + Express
- MongoDB + Mongoose
- Redis (optional cache)

## Endpoints

- `GET|POST /api/workers`
- `GET|POST /api/projects`
- `GET|POST /api/materials`
- `GET|POST /api/equipment`
- `GET|POST /api/salary`
- `GET|POST /api/reports`
- `GET|POST /api/blog`
- `PUT|DELETE /api/*/:id`
- `GET /api/health`

## Run

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Default server URL: `http://localhost:5000`

By default Redis is disabled in `.env` using `REDIS_ENABLED=false`.
Set `REDIS_ENABLED=true` only if your Redis server is running.

## Telegram Bot (Admin / Engineer / Brigadier)

The backend includes a Telegram bot for:

- Reports
- Alerts
- Order intake and acceptance
- Approval / rejection flow

### Setup

1. Create bot token in Telegram via `@BotFather`
2. Put token into `.env`:

```bash
TELEGRAM_BOT_TOKEN=your_bot_token_here
```

3. Install dependencies and run backend:

```bash
npm install
npm run dev
```

### Bot commands

- `/start`
- `/help`
- `/lang`
- `/role`
- `/report <type> | <title> | <details>`
- `/alert <text>`
- `/order <admin|engineer|brigadier> | <title> | <details>`
- `/accept <ORDER_CODE>`
- `/approve <ORDER_CODE>`
- `/reject <ORDER_CODE>`
- `/orders`

### Languages

Bot interface supports:

- Tajik (`tg`)
- Russian (`ru`)
- English (`en`)
