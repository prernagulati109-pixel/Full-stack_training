import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import DisplayMessage from "./components/DisplayMessage";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Prerna", age: 22 },
    { id: 2, name: "Aisha", age: 25 }
  ]);

  const [message, setMessage] = useState("");

  // Task 3: Child → Parent
  const handleSelectStudent = (student) => {
    console.log("Selected Student:", student);
  };

  // Task 4: Add student
  const addStudent = (newStudent) => {
    setStudents([...students, { ...newStudent, id: Date.now() }]);
    console.log("New Student Added:", newStudent);
  };

  // Task 6: Grandchild → Parent
  const handleRating = (rating) => {
    console.log("Rating from StudentDetails:", rating);
  };

  return (
    <div>
      <h1>Props Drilling Assignment</h1>

      {/* Task 4 */}
      <AddStudent addStudent={addStudent} />

      {/* Task 2 + Task 3 + Task 6 */}
      <StudentList
        students={students}
        onSelect={handleSelectStudent}
        onRate={handleRating}
      />

      {/* Task 5 */}
      <DisplayMessage component={<h2>Hello from App Component</h2>} />
    </div>
  );
}

export default App;