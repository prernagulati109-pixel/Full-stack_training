import React from "react";
import StudentDetails from "./StudentDetails";

function StudentItem({ student, onSelect, onRate }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px" }}>
      
      {/* Task 1: Basic Props */}
      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>

      {/* Task 3: Child → Parent */}
      <button onClick={() => onSelect(student)}>
        Select Student
      </button>

      {/* Task 2 + Task 6 */}
      <StudentDetails student={student} onRate={onRate} />
    </div>
  );
}

export default StudentItem;
