# SparkCademy Employee Management

This repository already contained a legacy JSP employee app. The current Spring Boot + React application is kept in separate folders so the existing project is preserved:

- `employee-management-backend/` — Java 17, Spring Boot, and MySQL backend
- `employee-management-frontend/` — React + Vite frontend
- `EmployeeManagementsystem/` — pre-existing legacy JSP application

## Run the backend

Start MySQL and create the `spark_ems` database. In PowerShell, set the database credentials before starting Spring Boot:

```powershell
$env:DB_USERNAME = "your-mysql-username"
$env:DB_PASSWORD = "your-mysql-password"
Set-Location .\employee-management-backend
.\mvnw.cmd spring-boot:run
```

The backend listens on `http://localhost:8080`. To use a different JDBC URL, set `DB_URL` before starting it; the default is `jdbc:mysql://localhost:3306/spark_ems`.

## Run the frontend

In another terminal:

```powershell
Set-Location .\employee-management-frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Axios sends requests directly to the backend at `http://localhost:8080`. The backend allows this frontend origin through `@CrossOrigin` on `EmployeeController`; no Vite proxy is used.

Keep database credentials in environment variables. Do not commit credentials or local `.env` files.
