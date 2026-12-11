# Task Management App

A small task manager with a React front-end and a Spring Boot back-end.
You can add a task (title + description) and see the list of all tasks.
Data is stored in an in-memory H2 database, so it resets every time the
back-end restarts.

## Tech

- Front-end: React 18 (Create React App), Bootstrap 5, `fetch` for API calls
- Back-end: Java 17+, Spring Boot 3, Spring Data JPA, H2, springdoc-openapi (Swagger UI)

## Project structure

```
entry-level-task-app/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── TaskList.js
│       │   └── TaskForm.js
│       ├── App.js
│       ├── index.js
│       └── index.css
└── backend/
    ├── pom.xml
    └── src/main/java/com/example/taskmanager/
        ├── TaskManagerApplication.java
        ├── model/Task.java
        ├── repository/TaskRepository.java
        └── controller/TaskController.java
```

## API

| Method | Endpoint | Description       |
|--------|----------|-------------------|
| GET    | /tasks   | Fetch all tasks   |
| POST   | /tasks   | Create a new task |

Example POST body:

```json
{
  "title": "Prepare for tomorrow's meeting",
  "description": "Prepare the slides and gather the necessary documents."
}
```

`title` is required. A blank title returns `400 Bad Request`.

When the back-end is running you can try the endpoints from the browser
with Swagger UI: http://localhost:8080/swagger-ui.html
(the raw OpenAPI spec is at http://localhost:8080/v3/api-docs).

## Setup

### Prerequisites

- Java 17 or newer
- Maven 3.8+
- Node.js 18+ and npm

### Back-end

```bash
cd backend
mvn spring-boot:run
```

The API runs on http://localhost:8080 and Swagger UI on
http://localhost:8080/swagger-ui.html.

The port is set in `backend/src/main/resources/application.properties`
(`server.port`). If you change it, also update `API_URL` in
`frontend/src/App.js`.

The H2 console is available at http://localhost:8080/h2-console
(JDBC URL: `jdbc:h2:mem:taskdb`, user: `sa`, empty password).

Run the tests with:

```bash
mvn test
```

### Front-end

In a second terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at http://localhost:3000. Start the back-end first,
otherwise the task list won't load.
