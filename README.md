# Todo List Application

A full-stack todo list application built with **React** frontend, **Java Spring Boot** backend, and **PostgreSQL** database. The entire application runs in Docker containers for easy deployment and development.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Docker Setup](#docker-setup)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

## Features

### Frontend
- ✅ Create new todos
- ✅ View all todos with completion status
- ✅ Mark todos as complete/incomplete
- ✅ Edit todo titles
- ✅ Delete todos
- ✅ Progress bar showing completion percentage
- ✅ Responsive design with modern UI
- ✅ Real-time updates from backend

### Backend
- ✅ RESTful API with complete CRUD operations
- ✅ PostgreSQL database integration
- ✅ Data validation and error handling
- ✅ CORS enabled for frontend communication
- ✅ Health check endpoint
- ✅ Automatic timestamps for created/updated records

### Database
- ✅ PostgreSQL 13
- ✅ Automatic schema initialization
- ✅ Indexed queries for performance

## Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

### Backend
- **Java** 17 - Programming language
- **Spring Boot** 3.1.5 - Web framework
- **Spring Data JPA** - ORM for database operations
- **PostgreSQL** 13 - Database
- **Lombok** - Reduces boilerplate code
- **Maven** - Build tool

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Project Structure

```
to-do-list/
├── frontend/                          # React application
│   ├── public/
│   │   └── index.html               # Main HTML file
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.js          # Add new todo form
│   │   │   ├── TodoForm.css
│   │   │   ├── TodoList.js          # List of todos
│   │   │   ├── TodoList.css
│   │   │   ├── TodoItem.js          # Individual todo item
│   │   │   └── TodoItem.css
│   │   ├── App.js                   # Main app component
│   │   ├── App.css
│   │   ├── index.js                 # React entry point
│   │   └── index.css
│   ├── .env                         # Environment variables
│   ├── package.json                 # Dependencies
│   └── Dockerfile                   # Docker configuration
│
├── backend/                           # Java Spring Boot API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/todolist/
│   │   │   │   ├── TodoListApplication.java     # Main application
│   │   │   │   ├── controller/
│   │   │   │   │   ├── TodoController.java      # REST endpoints
│   │   │   │   │   ├── TodoRequest.java         # Request DTO
│   │   │   │   │   └── HealthController.java    # Health check
│   │   │   │   ├── service/
│   │   │   │   │   └── TodoService.java         # Business logic
│   │   │   │   ├── model/
│   │   │   │   │   └── Todo.java                # Entity model
│   │   │   │   └── repository/
│   │   │   │       └── TodoRepository.java      # Data access
│   │   │   └── resources/
│   │   │       └── application.properties       # Configuration
│   │   └── test/                    # Unit tests
│   ├── .env                         # Environment variables
│   ├── pom.xml                      # Maven dependencies
│   ├── Dockerfile                   # Docker configuration
│   └── package.json                 # Legacy (replaced by pom.xml)
│
├── database/
│   └── init.sql                     # Database schema initialization
│
├── docker-compose.yaml              # Docker Compose configuration
└── README.md                        # This file
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (v20.10+) - [Install Docker](https://docs.docker.com/get-docker/)
- **Docker Compose** (v2.0+) - [Install Docker Compose](https://docs.docker.com/compose/install/)

Alternatively, for local development without Docker:
- **Node.js** (v16+) and **npm**
- **Java** 17 JDK
- **Maven** 3.9+
- **PostgreSQL** 13

## Installation

### Using Docker (Recommended)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/todo-list.git
   cd todo-list
   ```

2. **Build and start the application:**
   ```bash
   docker-compose up --build
   ```

   This command will:
   - Build the frontend image
   - Build the backend image
   - Create the PostgreSQL container
   - Start all three services

3. **Wait for initialization:**
   - The database initialization may take a few seconds
   - The backend will automatically create tables on startup

### Local Development Setup

If you prefer to run locally without Docker:

#### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   mvn clean install
   ```

3. **Update application.properties** with your local database:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/to_do_list
   ```

4. **Ensure PostgreSQL is running:**
   ```bash
   # Create database
   createdb to_do_list
   ```

5. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

#### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

## Running the Application

### With Docker Compose

```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000/api
- **Database:** localhost:5432 (PostgreSQL)

## API Endpoints

All endpoints are prefixed with `/api/todos`

### Get All Todos
```http
GET /api/todos
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Learn Docker",
    "completed": true,
    "createdAt": "2025-11-29T10:30:00",
    "updatedAt": "2025-11-29T10:30:00"
  }
]
```

### Get Single Todo
```http
GET /api/todos/{id}
```

**Response:**
```json
{
  "id": 1,
  "title": "Learn Docker",
  "completed": true,
  "createdAt": "2025-11-29T10:30:00",
  "updatedAt": "2025-11-29T10:30:00"
}
```

### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries"
}
```

**Response (201 Created):**
```json
{
  "id": 2,
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2025-11-29T11:00:00",
  "updatedAt": "2025-11-29T11:00:00"
}
```

### Update Todo
```http
PUT /api/todos/{id}
Content-Type: application/json

{
  "title": "Buy groceries and cook dinner",
  "completed": true
}
```

**Response:**
```json
{
  "id": 2,
  "title": "Buy groceries and cook dinner",
  "completed": true,
  "createdAt": "2025-11-29T11:00:00",
  "updatedAt": "2025-11-29T11:30:00"
}
```

### Delete Todo
```http
DELETE /api/todos/{id}
```

**Response:**
```json
{
  "message": "Todo deleted successfully"
}
```

### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "OK"
}
```

## Environment Variables

### Frontend (.env)
```properties
REACT_APP_API_URL=http://localhost:8000/api
```

### Backend (.env)
```properties
DATABASE_URL=postgresql://postgres:postgres@db:5432/to_do_list
PORT=8000
NODE_ENV=production
```

### Docker Compose (docker-compose.yaml)
```yaml
DATABASE_URL=postgresql://postgres:postgres@db:5432/to_do_list
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=to_do_list
```

## Docker Setup

### Docker Compose Configuration

The application uses a multi-container setup:

1. **PostgreSQL Database Container**
   - Image: postgres:13
   - Port: 5432
   - Persistent volume: db_data
   - Initialization script: database/init.sql

2. **Backend Container**
   - Built from: ./backend/Dockerfile
   - Port: 8000
   - Depends on: db
   - Multi-stage build for optimized image size

3. **Frontend Container**
   - Built from: ./frontend/Dockerfile
   - Port: 3000
   - Depends on: backend

### Building Images

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend
```

### Managing Containers

```bash
# List running containers
docker-compose ps

# Execute command in container
docker-compose exec backend bash
docker-compose exec frontend sh

# Remove all containers and volumes
docker-compose down -v
```

## Development

### Making Changes

#### Frontend Changes
1. Edit files in `frontend/src/`
2. Changes automatically reload in development mode
3. Build for production: `npm run build`

#### Backend Changes
1. Edit files in `backend/src/`
2. With Docker: Changes require rebuild (`docker-compose up --build`)
3. Locally: Use `mvn spring-boot:run` with hot reload

### Database Changes

To modify the database schema:
1. Edit `database/init.sql`
2. Rebuild containers: `docker-compose down -v && docker-compose up --build`

### Running Tests

#### Backend
```bash
# Run all tests
mvn test

# Run specific test
mvn test -Dtest=TodoControllerTest
```

#### Frontend
```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process using port
# Windows
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :3000

# Kill process
# Windows
taskkill /PID <PID> /F

# macOS/Linux
kill -9 <PID>
```

#### Database Connection Error
```bash
# Check if PostgreSQL container is running
docker-compose ps

# View database logs
docker-compose logs db

# Restart database
docker-compose restart db
```

#### Backend Compilation Error
```bash
# Clean and rebuild
mvn clean install

# Rebuild Docker image
docker-compose build --no-cache backend
```

#### Frontend Not Loading
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild Docker image
docker-compose build --no-cache frontend
```

#### Cannot Connect to Backend API
1. Verify backend is running: `http://localhost:8000/api/health`
2. Check CORS configuration in TodoListApplication.java
3. Verify REACT_APP_API_URL in frontend/.env
4. Check network logs in browser DevTools

### Debug Mode

#### View Container Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 backend
```

#### Execute Commands in Container
```bash
# Backend
docker-compose exec backend bash

# Frontend
docker-compose exec frontend sh

# Database
docker-compose exec db psql -U postgres -d to_do_list
```

#### Check Database

```bash
# Connect to database
psql -h localhost -U postgres -d to_do_list

# List tables
\dt

# View todos
SELECT * FROM todos;

# Exit
\q
```

## Performance Tips

1. **Database Indexing**: Already optimized with index on created_at
2. **API Caching**: Add caching headers in backend responses
3. **Frontend Optimization**: Production build minifies code
4. **Docker Volumes**: Use named volumes for better performance

## Security Considerations

⚠️ **This is a development application. For production:**

1. Change default database credentials
2. Use environment variables for sensitive data
3. Enable HTTPS/SSL
4. Add authentication/authorization
5. Implement input validation and sanitization
6. Use API rate limiting
7. Add CSRF protection
8. Implement proper error handling

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please refer to the project documentation or contact the development team.

---

**Last Updated:** November 29, 2025
