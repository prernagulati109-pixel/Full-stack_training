import React from "react";

function StudentDetails({ student, onRate }) {
  const handleClick = () => {
    if (student.rating < 5) {
      onRate(student.id, 1); // increase
    } else {
      onRate(student.id, -1); // reset to 0
    }
  };

  return (
    <div>
      <p>Details of {student.name}</p>

      {/* ✅ Single Button */}
      <button onClick={handleClick}>
        Add / Reset ⭐
      </button>

      <p>Rating: {"⭐".repeat(student.rating)}</p>
    </div>
  );
}

export default StudentDetails;