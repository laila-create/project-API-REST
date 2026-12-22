# REST API – Training School Management

This project consists of designing and developing a complete REST API.

The API allows the management of different resources within a training school using Node.js, Express.js, Prisma, and PostgreSQL.

It provides CRUD operations (Create, Read, Update, Delete) to create, retrieve, update, and delete different resources.

## Technologies Used

| Technology | Description |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework for building the API |
| Prisma ORM | ORM for database management |
| PostgreSQL | Relational database management system |
| JavaScript | Programming language |
| Git | Version control system |
| GitHub | Repository hosting and collaboration |
| Postman / Thunder Client | API endpoint testing tools |

## Project Structure

```text
project-API-REST/
│
├── middlewares/
│   └── errorHandler.js
│
├── routes/
│   ├── formations.js
│   ├── sessions.js
│   └── ...
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── prisma.js
├── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/laila-create/project-API-REST.git
```

### 2. Navigate to the Project Directory

```bash
cd project-API-REST
```

### 3. Install Dependencies

```bash
npm install
```

## Configuration

### 1. Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add the following variables:

```env
PORT=3000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

### 2. Security

The `.env` file contains sensitive information.

It should never be published to GitHub.

Add the following entries to `.gitignore`:

```gitignore
node_modules/
.env
```

## Database

The database is managed using PostgreSQL and Prisma ORM.

The database schema is defined in:

```text
prisma/schema.prisma
```

It contains the different models and their relationships.

### Prisma Commands

Apply database migrations:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

Open Prisma Studio:

```bash
npx prisma studio
```

Migrations allow the database structure to stay synchronized with changes made to the Prisma schema.

## Running the Server

To start the server in development mode:

```bash
npm run dev
```

If no `dev` script is configured in `package.json`, use:

```bash
node server.js
```

Once the server is running, the API will be accessible at:

```text
http://localhost:3000
```

The port can be changed in the `.env` file.

---

## API Endpoints

The API provides REST endpoints that allow CRUD operations on the different resources.

### Formations

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/formations` | Retrieve all formations |
| POST | `/formations` | Create a new formation |
| GET | `/formations/:id` | Retrieve a formation by ID |
| PATCH | `/formations/:id` | Update a formation |
| DELETE | `/formations/:id` | Delete a formation |

### HTTP Status Codes

| Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Request successful |
| 201 | Created | Resource successfully created |
| 400 | Bad Request | Invalid data |
| 404 | Not Found | Resource not found |

---

## Testing

The API endpoints can be tested using:

- Postman
- Thunder Client
- curl
- `.http` files

---

## Work Distribution

The project is developed by a team of two members.

Each member is responsible for three resources.

For each assigned resource, the responsible team member handles:

- Prisma model definition.
- CRUD routes.
- Data validation.
- Error handling.
- Endpoint testing.

### Resource Distribution

| Resource | Responsible Member | Endpoints |
|---|---|---|
| Students (`etudiants`) | Laila | GET, POST, GET/:id, PATCH/:id, DELETE/:id |
| Enrollments (`inscriptions`) | Safa | GET, POST, GET/:id, PATCH/:id, DELETE/:id |
| Evaluations (`evaluations`) | Laila | GET, POST, GET/:id, PATCH/:id, DELETE/:id |
| Trainers (`formateurs`) | Laila | GET, POST, GET/:id, PATCH/:id, DELETE/:id |
| Training Programs (`formations`) | Safa | GET, POST, GET/:id, PATCH/:id, DELETE/:id |
| Sessions (`sessions`) | Safa | GET, POST, GET/:id, PATCH/:id, DELETE/:id |

---

**Backend Development · REST API · Node.js · Express.js · Prisma · PostgreSQL**