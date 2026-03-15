# Library Management System - Bosta Backend Technical Assessment

A RESTful API built with **NestJS** and **PostgreSQL** that facilitates library operations: managing books, registering borrowers, processing checkouts/returns, and generating aggregated analytical reports.

**Repository:** [https://github.com/ahmedhesein1/Library-Management-System](https://github.com/ahmedhesein1/Library-Management-System)

## Architecture & Tech Stack
- **Framework:** NestJS
- **Database:** PostgreSQL
- **ORM:** TypeORM
- **Authentication:** Basic Authentication (`passport-http`)
- **Validation:** `class-validator` & `class-transformer`
- **Rate Limiting:** `@nestjs/throttler`
- **Containerization:** Docker & Docker Compose
- **Testing:** Jest

---

## Getting Started

### Prerequisites
- Node.js (v20+)
- pnpm
- Docker & Docker Compose

### 1. Running via Docker (Recommended)
This approach spins up both the Node application and the PostgreSQL database container cleanly.

```bash
git clone https://github.com/ahmedhesein1/Library-Management-System.git
cd Library-Management-System

docker-compose up -d --build
```
> The API will be available at `http://localhost:3000`. Run migrations (see below) to create the database schema.

### 2. Running Locally (Development)
You need a running PostgreSQL instance and a `.env` file.

```bash
git clone https://github.com/ahmedhesein1/Library-Management-System.git
cd Library-Management-System

pnpm install
cp .env.examble .env
# Edit .env with your DB credentials

pnpm run build
pnpm run migration:run
pnpm run start:dev
```

### 3. Migrations
Migrations live in **`src/database/migrations/`** and are compiled to `dist/database/migrations/` on build.

To apply pending migrations (after pulling or changing DB):

```bash
pnpm run build
pnpm run migration:run
```

---

## API Endpoints

All endpoints use **Base URL:** `http://localhost:3000`. You can import **`postman_collection.json`** into Postman (collection variable `baseUrl` = `http://localhost:3000`).

Protected routes use **Basic Auth.** Default credentials (configurable in `.env`): **Username:** `admin` · **Password:** `admin123`.

### Books
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/books` | List books. Query: `page`, `limit`, `title`, `author`, `isbn` (ILike search). | No |
| `GET` | `/books/:id` | Get one book by UUID. | No |
| `POST` | `/books` | Add a book. Body: `title`, `author`, `isbn`, `available_quantity`, `shelf_location`. | Yes |
| `PATCH` | `/books/:id` | Update a book (partial body). | Yes |
| `DELETE` | `/books/:id` | Remove a book. | Yes |

### Borrowers
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/borrowers/register` | Register borrower. Body: `name`, `email`, `password`. | No |
| `GET` | `/borrowers` | List borrowers. Query: `page`, `limit`, `name`, `email`. | Yes |
| `GET` | `/borrowers/:id` | Get one borrower by UUID. | No |
| `PATCH` | `/borrowers/:id` | Update borrower (partial: `name`, `email`, `password`). | No |
| `DELETE` | `/borrowers/:id` | Delete borrower. | Yes |

### Borrowing Process
| Method | Endpoint | Description | Auth | Rate limit |
|--------|----------|-------------|------|------------|
| `POST` | `/borrowings/checkout` | Check out a book. Body: `book_id`, `borrower_id` (UUIDs). | Yes | 5/min |
| `POST` | `/borrowings/return` | Return a book. Body: `book_id`, `borrower_id` (UUIDs). | Yes | 5/min |
| `GET` | `/borrowings/active/:borrowerId` | List books currently out for a borrower. | Yes | No |
| `GET` | `/borrowings/overdue` | List all overdue borrowings. | Yes | No |

### Reports (exports)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/reports/borrowings` | Export borrowings. Query: `format=csv` or `format=xlsx`; optional `from`, `to` (YYYY-MM-DD). Default: last month. | Yes |
| `GET` | `/reports/overdue` | Export overdue borrowings. Query: `format=csv` or `format=xlsx`; optional `from`, `to`. Default: last month. | Yes |

---

## Database Schema

Open [docs/database-schema.html](docs/database-schema.html) in a browser, then **Print → Save as PDF** (Ctrl+P / Cmd+P).
You can find pdf file in docs/

## Database Design & Assumptions
- **Pessimistic Locking:** Checkout and return use TypeORM transactions with `pessimistic_write` for concurrency safety.
- **Indexing:** Indexes on `Book` (`title`, `author`, `isbn`) for read-heavy search/list.
- **Passwords:** Hashed with bcrypt on register and update.
- **Due dates:** 14 days from checkout.
