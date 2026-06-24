.PHONY: up down logs migrate seed

up:
	docker compose up -d

down:
	docker compose down

logs:
	docker compose logs -f

dev:
	npm run dev

migrate:
	npx prisma migrate dev

seed:
	npx tsx prisma/seed.ts

db-push:
	npx prisma db push

generate:
	npx prisma generate
