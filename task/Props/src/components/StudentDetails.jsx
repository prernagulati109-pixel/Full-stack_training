import React from "react";

function StudentDetails({ student, onRate }) {
  return (
    <div>
      <p>Details of {student.name}</p>

      {/* Task 6: Grandchild → Parent */}
      <button onClick={() => onRate(5)}>
        Give Rating ⭐⭐⭐⭐⭐
      </button>
    </div>
  );
}

export default StudentDetails;
