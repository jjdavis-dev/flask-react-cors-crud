const API_URL = "http://127.0.0.1:5000";

export const getStudents = async () => {
  const res = await fetch(`${API_URL}/get_students`);
  return await res.json();
};

export const addStudent = async (student) => {
  const res = await fetch(`${API_URL}/add_student`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  return await res.json();
};

export const updateStudent = async (id, student) => {
  const res = await fetch(`${API_URL}/update_student/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  return await res.json();
};

export const deleteStudent = async (id) => {
  const res = await fetch(`${API_URL}/delete_student/${id}`, {
    method: "DELETE",
  });

  return await res.json();
};