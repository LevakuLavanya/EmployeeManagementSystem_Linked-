# People Desk — Employee Management

A responsive React + Vite frontend for the existing Spring Boot employee API. The frontend sends requests directly to `http://localhost:8080/employee`. Since the frontend (`http://localhost:5173`) and backend (`http://localhost:8080`) have different origins, the Spring controller allows the frontend origin with `@CrossOrigin`.

## Run locally

1. Start the Spring Boot backend from `employee-management-backend`:
   - Windows: `.\mvnw.cmd spring-boot:run`
   - macOS/Linux: `./mvnw spring-boot:run`
2. Make sure the backend's configured database is running and the API is available on port `8080`.
3. In `employee-management-frontend`, install packages and start Vite:
   - `npm install`
   - `npm run dev`
4. Open `http://localhost:5173`. Vite is configured to use this exact port because Spring allows that origin. If the port is already in use, stop the other process rather than using a different port.

## How CORS works here

The browser sends an Axios request from `http://localhost:5173` directly to `http://localhost:8080/employee`. These are different origins because their ports differ. `@CrossOrigin(origins = "http://localhost:5173")` on `EmployeeController` tells Spring to allow requests from this frontend origin. There is no Vite proxy in this setup.

To create a production build, run `npm run build` in this folder.

The directory supports listing/searching, creating, editing, and deleting employee records. The form validates name, age, email, and salary before sending API requests.
