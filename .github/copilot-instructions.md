# TaskFlow repository instructions

## Project layout

TaskFlow is a small two-process MERN application. There is no npm workspace or monorepo orchestrator.

- `backend/`: Express API and Mongoose persistence.
- `frontend/`: React 18 application built by Vite.
- MongoDB is the only external runtime dependency.

The frontend calls `http://localhost:5000/api/tasks` directly. Keep frontend API edits and backend route/port changes synchronized.

## Commands

Run backend and frontend commands from their respective directories.

### Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Set `MONGO_URI` in `backend/.env`; `PORT` defaults to `5000`. The server exits when `MONGO_URI` is missing or MongoDB cannot be reached.

```powershell
npm start
```

`npm start` runs the server once with Node. `npm run dev` uses nodemon.

Health check:

```powershell
curl http://localhost:5000/api/health
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

There is no lint script and no automated test suite. The package's `npm run build` script is currently `vite` rather than `vite build`; for a real production build, run:

```powershell
cd frontend
npm exec vite build
```

There is no supported single-test command because no test runner or test files are configured. Use the README testing checklist and direct API checks for verification.

## Architecture and data flow

- `backend/src/server.js` loads environment variables, enables CORS and JSON parsing, registers `/api/health` and `/api/tasks`, connects to MongoDB, then starts Express.
- `backend/src/routes/tasks.js` owns all task HTTP behavior. It validates task ObjectIds, builds partial update objects, and maps failures to JSON responses.
- `backend/src/models/Task.js` defines the Mongoose `Task` model: `title`, `description`, and `status`, plus timestamps.
- `frontend/src/main.jsx` mounts `App.jsx` in React Strict Mode.
- `frontend/src/App.jsx` is currently the main UI and state owner. It loads the task list, renders dashboard/overview/task views, and performs create/update/delete Axios requests.

The API is a simple REST CRUD surface: task reads return newest-first, creates accept title/description, updates accept partial title/description/status changes, and deletes return a confirmation message.

## Backend conventions

- Use ES modules (`type`: `module`); imports include explicit `.js` extensions.
- Route handlers are async functions with local try/catch blocks and direct `res.status(...).json(...)` responses.
- Task status values are exactly `Pending` and `Completed`.
- Preserve model validation by using `runValidators: true` for updates.
- Validate route ObjectIds before Mongoose lookup/update/delete operations.
- Keep new API endpoints under `backend/src/routes/` and mount them from `backend/src/server.js`.

## Frontend conventions

- The UI is a single component in `App.jsx`, with local React state and `useMemo` for filtered task views.
- Data access is a hard-coded Axios base URL (`API`) at the top of `App.jsx`; refresh the list after create, update, status toggle, and delete operations.
- Preserve the existing status filter values: `All`, `Pending`, and `Completed`.
- Task IDs are MongoDB `_id` values and must be used when constructing API URLs.
- Task editing reuses the create form state through `editingId`; submit in edit mode sends a PUT to `/api/tasks/:id`.
- Styling is split between `App.css` for the application shell/components and `index.css` for document-wide defaults. Preserve the existing responsive breakpoints in `App.css`.
