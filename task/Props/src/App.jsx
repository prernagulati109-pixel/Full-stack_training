import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import DisplayMessage from "./components/DisplayMessage";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Anjali", age: 24, rating: 0 },
    { id: 2, name: "Aisha", age: 25, rating: 0 }
  ]);

  const [message, setMessage] = useState("");

  const handleSelectStudent = (student) => {
    console.log("Selected Student:", student);
  };

  const addStudent = (newStudent) => {
    setStudents([...students, { ...newStudent, id: Date.now(), rating: 0 }]);
  };

  const handleRating = (id, value) => {
  setStudents((prevStudents) =>
    prevStudents.map((student) =>
      student.id === id
        ? {
            ...student,
            rating: Math.max(0, Math.min(5, student.rating + value))
          }
        : student
    )
  );
};

  return (
    <div>
      <h1>Props Drilling Assignment</h1>

      <AddStudent addStudent={addStudent} />

      <StudentList
        students={students}
        onSelect={handleSelectStudent}
        onRate={handleRating}g
      />

      <DisplayMessage component={<h2>Hello from App Component</h2>} />
    </div>
  );
}

export default App;