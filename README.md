# Smart Study Planner (MERN Stack)

A beginner-friendly full-stack study planner built with React, Express, Node.js and MongoDB.

## Features
- Student registration, login and logout
- Password hashing with bcrypt
- JWT authentication
- Protected dashboard and study-session APIs
- Add, view, edit, delete study sessions
- Mark sessions Pending / Completed
- Today's sessions, Due Now and Overdue labels
- Daily progress: completed sessions, total sessions and minutes completed
- Per-user data isolation (users can access only their own sessions)
- Client-side form validation

> Reminders are displayed inside the application only. No email, SMS or push notifications are used.

## Requirements
- Node.js 18+
- npm
- MongoDB Atlas account or local MongoDB

## 1. Start the backend

Open a terminal in the `server` folder:

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and fill in your MongoDB connection string and a long random JWT secret.

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/smart-study-planner
JWT_SECRET=replace_this_with_a_long_random_secret
```

Start the backend:

```bash
npm run dev
```

Expected message: `Server running on port 5000` and `MongoDB connected`.

## 2. Start the frontend

Open a second terminal in the `client` folder:

```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

The frontend calls the backend at `http://localhost:5000/api` by default.

## 3. Use the app
1. Register a new student account.
2. Log in.
3. Add a study session with subject, topic, date, duration and reminder time.
4. Edit, delete or mark sessions as completed.
5. Check today's dashboard and progress summary.

## Project structure

```text
smart-study-planner/
├── client/                 React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── server/                 Express + MongoDB backend
    ├── config/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── .env.example
    └── server.js
```

## Important
- Never upload your real `.env` file or database password to GitHub.
- `.env` is ignored by Git; only `.env.example` is included.
- This is a learning project. Before public production deployment, add HTTPS, stronger rate limiting, secure cookie/token storage, logging and deployment-specific CORS settings.
