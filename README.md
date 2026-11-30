# Student Management System

A full-stack web application for managing student records with CRUD operations, search, filtering, sorting, and pagination.

## Features

- Add new students
- Update student details
- Delete students with confirmation
- Search students by name
- Filter students by department, year, and section
- Sort students by name and year
- Pagination for student records
- Form validation
- Duplicate roll number and email handling
- Error handling and user feedback
- MongoDB database integration
- RESTful API integration

## Tech Stack

### Frontend

- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

student-management-system/
├── controllers/
│ └── studentController.js
├── models/
│ └── Student.js
├── routes/
│ └── studentRoutes.js
├── frontend/
│ └── React application
├── db.js
├── server.js
├── package.json
└── .gitignore

## REST API

| Method | Endpoint        | Description         |
| ------ | --------------- | ------------------- |
| GET    | `/students`     | Get students        |
| GET    | `/students/:id` | Get a student by ID |
| POST   | `/students`     | Add a student       |
| PUT    | `/students/:id` | Update a student    |
| DELETE | `/students/:id` | Delete a student    |

The GET endpoint also supports search, filtering, sorting, and pagination using query parameters.

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/keerthisreesamudrala-cyber/student-management-system.git
cd student-management-system
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```text
MONGO_URI=your_mongodb_connection_string
```

### 4. Start the backend

```bash
node server.js
```

The backend runs on:

```text
http://localhost:3000
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Application Flow

```text
User
  ↓
React Frontend
  ↓
REST API
  ↓
Node.js + Express.js
  ↓
Mongoose
  ↓
MongoDB
```

## Future Improvements

- Authentication and authorization
- Student profile pages
- Dashboard with student statistics
- Deployment to a cloud platform
- Role-based access control
- Export student records

## Author

Keerthi Sree Samudrala
