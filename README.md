# Kanban Board for Task Management

A responsive Kanban board where teams create workspaces, manage tasks across three columns, and track progress on a dashboard.

## Tech Stack
- React (Vite), Redux Toolkit, React Router
- Tailwind CSS
- @hello-pangea/dnd (drag and drop)
- Recharts (charts)
- socket.io-client (real-time client)
- Vitest (tests)

## Features
- **Auth pages:** Register and Login with protected routes. The login stays after a page refresh.
- **Workspaces:** create a workspace (the creator becomes Admin) and invite members by email (they become Member). Every workspace has its own board and dashboard.
- **Roles:** Admins can invite members and delete tasks. Members can add, edit and move tasks. People outside a workspace cannot open its board.
- **Kanban board:** three columns, Pending, Processing and Done, with drag and drop between and inside columns. Order numbers are renumbered after every move, so none repeat.
- **Tasks:** add, edit and delete tasks with a title, rich text description (bold, italic, lists), priority, due date and assignee.
- **Subtasks and comments:** a checklist and a comment list inside each task popup.
- **Overdue highlight:** a task is overdue when its due date has passed and it is not Done.
- **Dashboard:** total, completed, pending, processing and overdue counts, a completion percentage, a line chart of tasks completed over the last 7 days, and a pie chart of tasks per assignee.
- **Responsive:** works on phone, tablet and desktop.

## Project Structure
```
src/
├── components/   Board, Column, TaskCard, AddTaskForm, TaskModal, RichTextEditor, NavBar, ProtectedRoute, charts/
├── pages/        Login, Register, Workspace, Dashboard
├── store/        Redux slices (tasks, auth, workspace) and the store
├── services/     socket client
├── data/         constants and sample task shape
└── utils/        isOverdue, role and member hooks, realtime hook, HTML sanitizer
```

## Getting Started
```bash
npm install
npm run dev
```
Then open the local address shown in the terminal.

## Running Tests
```bash
npm test
```
Vitest tests cover the overdue rule and the Redux task actions (add, update, delete, move, upsert, ordering and workspace separation).

## Current Limitations
This version is **frontend only**. There is no backend yet:
- Login and register are simulated. Any email and password works.
- Data (tasks, workspaces, login) is saved in the browser's localStorage, not in a database.
- A Socket.io client is wired up. It listens for `task_created`, `task_updated` and `task_deleted`, and turns on when `VITE_SOCKET_URL` is set, but there is no server yet.
- The role rules (Admin and Member) are enforced in the interface only, not on a server.

## Planned Next Steps
- Node.js and Express REST API with JWT authentication and role checks (403 for non-members)
- PostgreSQL with Prisma for storing users, workspaces, tasks, subtasks and comments
- A Socket.io server that broadcasts task events to each workspace room
- API calls from the board (for example `PUT /api/tasks/:id` on drop) instead of local state