# Student Team Members Management Application

## 1. Project Description

This is a Student Team Members Management App built as a full-stack application using React.js, Node.js, Express.js, and MongoDB. The application allows users to add team members with profile photos, view all members, and open a dedicated details page for each team member.

## 2. Installation Steps

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

Make sure MongoDB is running locally before starting the backend.

## 3. How to Run

Run the backend:

```bash
cd backend
node server.js
```

Run the frontend:

```bash
cd frontend
npm start
```

Open `http://localhost:3000`.

## 4. API Endpoints

- `POST /members` Add a new member
- `GET /members` Get all members
- `GET /members/:id` Get member by ID
- `GET /api/members` Get all members (browser testable)
- `GET /api/members/:id` Get single member (browser testable)
