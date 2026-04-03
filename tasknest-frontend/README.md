# TaskNest Frontend

Фронтенд для системы управления задачами TaskNest (Kanban).

## Технологии

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Axios

## Структура проекта

```
app/
  (auth)/
    login/page.tsx        # Страница входа
    register/page.tsx     # Страница регистрации
  (protected)/
    dashboard/page.tsx    # Главная — список досок
    boards/[id]/page.tsx  # Детальная страница доски (Kanban)
middleware.ts             # Защита маршрутов (проверка accessToken cookie)
lib/api.ts                # Axios-клиент с авто-обновлением токена
contexts/AuthContext.tsx   # React-контекст авторизации
components/
  Navbar.tsx              # Навбар с именем пользователя и logout
  BoardCard.tsx           # Карточка доски
  TaskCard.tsx            # Карточка задачи с выбором статуса
  TaskForm.tsx            # Форма создания задачи
```

## Запуск

```bash
npm install
npm run dev
```

Фронтенд запустится на `http://localhost:3001` (если порт 3000 занят бэкендом).

## Переменные окружения

Создайте `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Аутентификация

- JWT-токены хранятся в **HTTP-only cookies** (accessToken, refreshToken)
- Middleware проверяет наличие `accessToken` cookie и редиректит неавторизованных на `/login`
- При 401 ошибке axios-интерцептор автоматически вызывает `POST /auth/refresh` и повторяет запрос
- Авторизованные пользователи редиректятся со страниц login/register на `/dashboard`

## Ролевой доступ

- **ADMIN** — может создавать и удалять доски, управлять задачами
- **USER** — может просматривать доски, создавать и управлять своими задачами

## Подключение к бэкенду

Все запросы используют `credentials: 'include'` для автоматической передачи cookies. CORS на бэкенде настроен на `http://localhost:3001`.
