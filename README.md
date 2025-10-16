# Task Automation Web App

This project allows users to create, view, update, and delete tasks using a modern web stack.

## Purpose

The purpose of this project is to demonstrate the ability to design and develop a dynamic, interactive web application using a full-stack framework. The app integrates frontend and backend technologies to process user input, store data in a database, and display content dynamically.

## Technologies Used

| Layer | Technology |
|-------|-------------|
| **Frontend** | React + Vite |
| **Backend** | Node.js + Express |
| **Database** | MongoDB / Mongoose |
| **Styling** | CSS |
| **HTTP Client** | Axios |

## Local Development Setup

### Setup the backend

```
cd server
cp .env.example .env
# Edit .env with your MongoDB connection string
npm install
npm run dev
```

### Setup the frontend

In a second terminal:
```
cd client
npm install
npm run dev
```

### How It Works

1. User Interface (React): Displays all tasks and allows adding, editing, and deleting tasks.
2. API Layer (Express): Handles HTTP requests (GET, POST, PATCH, DELETE).
3. Database (MongoDB): Stores all tasks with fields:
- title
- notes
- done
- createdAt
- updatedAt

### API Routes

| Method | Endpoint | Description |
|--------|-----------|-------------|
| **GET** | `/api/tasks` | List all tasks |
| **POST** | `/api/tasks` | Create a new task |
| **PATCH** | `/api/tasks/:id` | Update a task (title, notes, or done) |
| **DELETE** | `/api/tasks/:id` | Delete a task |


### Features

- Add tasks with a title and optional notes
- Edit task titles or notes inline
- Toggle completion status (done / not done)
- Delete tasks instantly
- Responsive, clean UI

### Future Work

- Add user authentication (login/register with JWT)
- Allow task prioritization (High, Medium, Low)
- Add due dates and notifications
- Add a “dark mode” theme for better UX