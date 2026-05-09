# Flask React CORS CRUD Demo

## Project Overview

This project demonstrates a React frontend communicating with a Flask backend while solving the CORS problem.

The frontend runs on a different origin than the backend, so Flask-CORS was used to allow communication between the applications.

The project includes full CRUD operations using a PostgreSQL database and one students table.

---

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- Fetch API

### Backend
- Flask
- Flask-CORS
- psycopg2
- PostgreSQL
- Python

### Testing
- Bruno API Client

---

## Project Structure

```txt
flask-react-cors-crud/
├── backend/
├── frontend/
├── bruno/
└── README.md
```

---

## Database Schema

Schema Name:

```sql
cors_demo
```

Table:

```sql
students
```

Columns:
- id
- name
- email

---

## CRUD Routes

### GET all students

```txt
/get_students
```

### GET student by ID

```txt
/get_student/<id>
```

### POST add student

```txt
/add_student
```

### PUT update student

```txt
/update_student/<id>
```

### DELETE student

```txt
/delete_student/<id>
```

---

## Solving the CORS Problem

The frontend runs on:

```txt
http://localhost:5173
```

The backend runs on:

```txt
http://127.0.0.1:5000
```

Because these are different origins, the browser blocks requests unless the backend allows them through CORS headers.

This was solved using Flask-CORS:

```python
CORS(app, origins=["http://localhost:5173"])
```

---

## Running the Backend

```bash
cd backend
venv\Scripts\activate
python app.py
```

---

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## API Testing

The API routes were tested using Bruno.

---

## Author

Johnny Davis