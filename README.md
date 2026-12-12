# Listify

Listify is a MERN stack task management application with JWT authentication, task and list CRUD, calendar filtering, search, recurrence metadata, and a responsive React interface.

## Structure

- `frontend/` - React/Vite client
- `backend/` - Express/MongoDB API

## Setup

1. Install dependencies:
   ```sh
   cd backend
   npm i
   npm run seed
   npm start
   cd frontend
   npm i
   npm run dev
   
   ```
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` and `JWT_SECRET`.
3. Start MongoDB locally or use an existing MongoDB connection string.
4. Run both applications:
   ```sh
   npm run dev
   ```

The frontend runs at `http://localhost:5173` and the backend at `http://localhost:5000`.
