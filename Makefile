.PHONY: help build up down restart logs migrate seed clean

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build Docker images
	docker-compose build

up: ## Start all services
	docker-compose up -d

down: ## Stop all services
	docker-compose down

restart: ## Restart all services
	docker-compose restart

logs: ## Show logs from all services
	docker-compose logs -f

migrate: ## Run database migrations
	docker-compose exec backend npm run migrate

seed: ## Seed database with sample data
	docker-compose exec backend npm run seed

etl: ## Run ETL job manually
	docker-compose exec backend npm run etl

clean: ## Remove all containers, volumes, and images
	docker-compose down -v --rmi all

setup: ## Initial setup: migrate and seed database
	make migrate
	make seed

# Production deployment targets
deploy: ## Deploy to production (requires DOMAIN and EMAIL)
	@if [ -z "$(DOMAIN)" ] || [ -z "$(EMAIL)" ]; then \
		echo "Error: DOMAIN and EMAIL required. Usage: make deploy DOMAIN=example.com EMAIL=admin@example.com"; \
		exit 1; \
	fi
	./deploy.sh $(DOMAIN) $(EMAIL)

ssl: ## Setup SSL certificate (requires DOMAIN and EMAIL)
	@if [ -z "$(DOMAIN)" ] || [ -z "$(EMAIL)" ]; then \
		echo "Error: DOMAIN and EMAIL required. Usage: make ssl DOMAIN=example.com EMAIL=admin@example.com"; \
		exit 1; \
	fi
	./setup-ssl.sh $(DOMAIN) $(EMAIL)

backup: ## Backup database
	./backup-db.sh

prod-up: ## Start production services
	docker compose -f docker-compose.prod.yml --env-file .env.production up -d

prod-down: ## Stop production services
	docker compose -f docker-compose.prod.yml --env-file .env.production down

prod-logs: ## View production logs
	docker compose -f docker-compose.prod.yml --env-file .env.production logs -f

prod-ps: ## Show production services status
	docker compose -f docker-compose.prod.yml --env-file .env.production ps

