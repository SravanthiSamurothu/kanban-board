# Kanban Board for Task Management

A responsive Kanban board where teams create workspaces, manage tasks across three columns, and track progress on a dashboard.

## Tech Stack
- React (Vite), Redux Toolkit, React Router
- Tailwind CSS
- @hello-pangea/dnd (drag and drop)
- Recharts (charts)

## Features
- **Auth pages:** Register and Login, with protected routes. The login stays after a page refresh.
- **Workspaces:** create a workspace (the creator becomes Admin) and invite members by email (they become Member). Only an Admin sees the invite form.
- **Kanban board:** three columns, Pending, Processing and Done, with drag and drop between and inside columns.
- **Tasks:** add, edit and delete tasks with a title, description, priority and due date.
- **Subtasks and comments:** a checklist and a comment list inside each task popup.
- **Overdue highlight:** a task is overdue when its due date has passed and it is not Done.
- **Dashboard:** total, completed, pending, processing and overdue counts, a completion percentage, a line chart of tasks completed over the last 7 days, and a pie chart of tasks per assignee.
- **Responsive:** works on phone, tablet and desktop.

## Project Structure
```
src/
├── components/   Board, Column, TaskCard, AddTaskForm, TaskModal, NavBar, ProtectedRoute, charts/
├── pages/        Login, Register, Workspace, Dashboard
├── store/        Redux slices (tasks, auth, workspace) and the store
├── data/         sample tasks
└── utils/        isOverdue helper
```

## Getting Started
```bash
npm install
npm run dev
```
Then open the local address shown in the terminal.

## Current Limitations
This version is **frontend only**. There is no backend yet:
- Login and register are simulated. Any email and password works.
- Data (tasks, workspaces, login) is saved in the browser's localStorage, not in a database.
- Real-time updates with Socket.io, the REST API, JWT authentication and PostgreSQL with Prisma are planned but not implemented.

## Planned Next Steps
- Node.js and Express REST API with JWT authentication and role checks (403 for non-members)
- PostgreSQL with Prisma for storing users, workspaces, tasks, subtasks and comments
- Socket.io events (`task_created`, `task_updated`, `task_deleted`) for live updates
- A rich text editor for task descriptions