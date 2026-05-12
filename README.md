# Task Manager

A minimalist full-stack task management application built with Spring Boot, Spring Data JPA, H2 in-memory database, and a Vanilla JavaScript frontend.

## Run locally

1. Install Java 17+ and Maven.
2. In the project root:
   ```bash
   mvn clean package
   java -jar target/task-manager-0.0.1-SNAPSHOT.jar
   ```
3. Open `http://localhost:8080` in your browser.

## Project structure

- `src/main/java/com/example/taskmanager`
  - `TaskManagerApplication.java` - Spring Boot entry point
  - `controller/TaskController.java` - REST API endpoints
  - `model/Task.java` - task entity with encapsulation
  - `model/UrgentTask.java` - urgent task subclass demonstrating inheritance
  - `repository/TaskRepository.java` - Spring Data JPA repository
- `src/main/resources/static` - frontend files (`index.html`, `styles.css`, `app.js`)
- `src/main/resources/application.properties` - H2 and JPA configuration
- `system.properties` - Java runtime version for platforms like Render

## Deploy to GitHub + Render

1. Create a GitHub repository.
2. In the project root:
   ```bash
   git add .
   git commit -m "Initial commit: task manager app"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. Create a Render Web Service and connect the GitHub repo.
4. Use build command:
   ```bash
   mvn clean package
   ```
5. Use start command:
   ```bash
   java -jar target/task-manager-0.0.1-SNAPSHOT.jar
   ```

## Notes

- H2 is configured in-memory for simple deployment and testing.
- Frontend is served automatically from `src/main/resources/static`.
