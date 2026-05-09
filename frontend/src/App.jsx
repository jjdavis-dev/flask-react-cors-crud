import { useEffect, useState } from "react";
import "./App.css";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentApi";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = {
      name: name,
      email: email,
    };

    if (editId) {
      await updateStudent(editId, student);
      setEditId(null);
    } else {
      await addStudent(student);
    }

    setName("");
    setEmail("");
    loadStudents();
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div className="app">
      <h1>Flask+React+CORS+CRUD</h1>

      <p>
        Here is my React frontend making requests to a Flask
        backend on a different port with CORS enabled. It is nothing special but it gets the job done.
      </p>

      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Student email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <div className="student-list">
        {students.map((student) => (
          <div className="student-card" key={student.id}>
            <h3>{student.name}</h3>
            <p>{student.email}</p>

            <button onClick={() => handleEdit(student)}>Edit</button>
            <button onClick={() => handleDelete(student.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;