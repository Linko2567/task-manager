# Task Manager

Веб-приложение для управления задачами. Стек: React, Node.js (Express), PostgreSQL, Python.

## Требования

Node.js 18+, PostgreSQL 14+, Python 3.9+, Git.

## Запуск

1. Создать базу и таблицу:

        createdb tasks_db
        psql tasks_db -f server/schema.sql

2. Настроить окружение (при необходимости поправить `DATABASE_URL`):

        cp server/.env.example server/.env

3. Запустить backend:

        cd server
        npm install
        npm start

4. В другом терминале запустить frontend:

        cd client
        npm install
        npm run dev

5. Открыть http://localhost:5173

## API

- `POST /tasks` — создать задачу (`{ "title": "...", "description": "..." }`)
- `GET /tasks` — список задач
- `PUT /tasks/:id` — изменить статус (`new`, `in_progress`, `done`)
- `DELETE /tasks/:id` — удалить задачу

## Экспорт в CSV (Python)

        cd python
        python3 -m venv venv
        source venv/bin/activate
        pip install -r requirements.txt
        python export_tasks.py

Файл `tasks.csv` появится в папке `python`.

## Запуск в Docker

Нужен установленный Docker Desktop.

    docker compose up --build -d
    docker ps

Сайт откроется на http://localhost:5173, API на http://localhost:3001.
Остановить: `docker compose down`.
