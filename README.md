# TaskFlow – MERN Task Management App

A simple full-stack task management application built using MongoDB, Express.js, React.js, and Node.js.

## Features

- Create tasks with a title and description
- View all tasks
- Filter tasks by All, Pending, and Completed
- Mark a task as completed or reopen it
- Edit task details
- Delete tasks
- Display total, pending, and completed task counts

## Technologies Used

- Frontend: React.js, Vite, Axios, Lucide React
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose

## Project Structure

```text
taskflow-mern-assessment/
├── backend/
│   ├── src/
│   │   ├── models/Task.js
│   │   ├── routes/tasks.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or newer
- MongoDB Atlas free cluster or local MongoDB

## Setup Instructions

### 1. Configure MongoDB

Create a MongoDB Atlas cluster, create a database user, and allow your IP address in Network Access.

Copy the MongoDB connection string and replace the username, password, and database name with your own details.

### 2. Start the Backend

Open a terminal inside the `backend` folder.

Install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env` and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Start the Frontend

Open another terminal inside the `frontend` folder.

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite, normally:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update task details or status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Check server status |

## Manual Testing Checklist

- [x] Backend starts and connects to MongoDB
- [x] Add a task
- [x] Refresh the page and confirm saved tasks remain
- [x] Edit a task
- [x] Complete and reopen a task
- [x] Filter tasks
- [x] Delete a task
- [ ] Check `/api/health` endpoint (not yet verified)

## CodeZero Usage Evidence

### Activity 1: Static Code Review

- **Prompt/action:** Asked CodeZero to review the React frontend, Express backend, MongoDB connection, and task operations, including adding, editing, deleting, completing, reopening, and filtering tasks.
- **Verification:** Reviewed CodeZero's findings against the local project source code.
- **Result:** Identified possible improvements involving input validation, status validation, duplicate submissions, DNS configuration, and deployment configuration. No files were modified during this review.

## Known Limitations

- Authentication and user-specific task ownership are not implemented.
- No automated test suite is included.
- Deployment is not configured.
- The frontend API URL is configured for local development.
