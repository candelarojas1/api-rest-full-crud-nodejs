# API REST CRUD (Node.js + Express + PostgreSQL)

API mínima de usuarios (crear, listar, ver por id, borrar) con persistencia en PostgreSQL dentro de Docker.

## Requisitos

- Node.js 18+
- Docker + Docker Compose

## Configuración

1. Clonar e ingresar:

```bash
cd ~/api-rest-full-crud-nodejs
```

2. Crear `.env`:

```bash
cat > .env << 'EOF'
PORT=3000
DATABASE_URL=postgres://app:app@localhost:5435/app
POSTGRES_USER=app
POSTGRES_PASSWORD=app
POSTGRES_DB=app
EOF
```

3. Instalar dependencias:

```bash
npm install
```

## Base de datos en Docker

Levantar Postgres:

```bash
docker compose up -d
```

## Ejecutar la API

```bash
npm run dev
```

## Endpoints

- GET `/users`
- GET `/users/:id`
- POST `/users` (body: `{ "name": "", "email": "" }`)
- DELETE `/users/:id`

## Ejemplos con curl

Crear:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Erne","email":"erne@example.com"}'
```

Listar:

```bash
curl http://localhost:3000/users
```

Borrar:

```bash
curl -X DELETE http://localhost:3000/users/1
```
