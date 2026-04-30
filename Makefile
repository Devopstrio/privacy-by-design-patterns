.PHONY: help build up down test lint migrate classify-sample anonymize-sample

help:
	@echo "Privacy-by-Design Patterns - Management Commands"
	@echo "-----------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "classify-sample    : Execute PII classification on sample data"
	@echo "anonymize-sample   : Execute anonymization pipeline on sample data"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api apps/worker core
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

classify-sample:
	docker-compose exec api python scripts/classify/run.py --input data/samples/user_data.json

anonymize-sample:
	docker-compose exec api python scripts/anonymize/run.py --input data/samples/pii_data.json
