# Student Management System – Codomax Module 03

A beginner-friendly full-stack project with a responsive frontend, Node.js/Express REST API and MySQL database.

## 1. Preview the design
Open `frontend/index.html` in a browser. The layout can be previewed immediately. Student create, read, update and delete actions need the backend and MySQL running.

## 2. Create the database
1. Open MySQL Workbench (or your MySQL client).
2. Open `database.sql`.
3. Run the complete SQL script.
4. It creates the `student_management` database and `students` table.

## 3. Configure the backend
1. Open the `backend` folder in VS Code.
2. In the backend folder, copy `.env.example` and rename the copy to `.env`.
3. Open `.env` and enter your MySQL password after `DB_PASSWORD=`.
4. Open VS Code Terminal with the backend folder selected.
5. Run:

```bash
npm install
npm start
```

You should see: `Server running at http://localhost:5000`

Keep this terminal running while using the website.

## 4. Open the frontend
Open `frontend/index.html` in your browser. The top-right status should change to **API connected** when the backend and database are ready.

## 5. REST API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Base URL: `http://localhost:5000`

## 6. Test with Postman
Example POST body (choose Body → raw → JSON):

```json
{
  "student_code": "STU001",
  "name": "Anitha R",
  "email": "anitha@example.com",
  "department": "ECE",
  "year": "II",
  "course": "B.E. ECE"
}
```

Use your own test records. Do not enter real classmates' personal information without permission.

## Notes
- This is a local development project, not a deployed public website.
- Do not upload your `.env` file or database password to GitHub.
- For the Codomax submission, follow the dashboard's required deliverables and include screenshots, repository link and LinkedIn post link as requested.
