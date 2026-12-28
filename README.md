# Employee Management System (MEAN Stack)

A full-stack CRUD web application built with **MongoDB, Express.js, Angular, and Node.js** for managing employee records.

---

## Back-End
* **Environment & Database:** Set up a Node.js environment, initialized the project with npm, and configured MongoDB and Mongoose v9 for database interaction with a collection named **`employees`**.
* **CRUD APIs & Architecture:** Developed RESTful CRUD APIs with Express.js v5, including modular routing, Mongoose schema validation (name, email, phone), centralized error handling, and asynchronous `async/await` operations following the **MVC / Service** architecture.
* **Testing & Verification:** Configured the Express server on port `8000` to connect to local or remote MongoDB (via `.env`), and tested/verified all endpoints using VS Code REST Client.

### Quick Start (Back-End)
1. Navigate to `backend/` and create a `.env` file with your MongoDB connection string:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/emp
   ```
2. Install dependencies and start the server:
   ```bash
   cd backend
   npm install
   npm start
   ```

---

## Front-End
* **Angular Setup & UI:** Built a responsive Single-Page Application (SPA) using **Angular** and **TypeScript**, featuring reactive/template-driven forms with input validation and a clean table view for displaying employee records.
* **API Integration:** Configured Angular's `HttpClient` service to communicate asynchronously with the Express REST API (`http://localhost:8000`) for creating, reading, updating, and deleting employees in real time.
* **Testing & Verification:** Served the application locally on port `4200` using Angular CLI (`ng serve`) and verified end-to-end data flow between the browser UI and MongoDB.

### Quick Start (Front-End)
```bash
cd frontend
npm ci
ng serve
```

---

## Project Structure
```text
meanStackApp/
├── backend/       # Node.js, Express 5 & Mongoose 9 REST API
├── frontend/      # Angular SPA client
├── .gitignore
└── README.md
```