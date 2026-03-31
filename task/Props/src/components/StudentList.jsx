import React from "react";
import StudentItem from "./StudentItem";

function StudentList({ students, onSelect, onRate }) {
  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onSelect={onSelect}
          onRate={onRate}
        />
      ))}
    </div>
  );
}

export default StudentList;