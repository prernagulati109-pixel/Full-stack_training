function UpdateProfile({ refresh }) {
  const updateUser = async () => {
    await fetch("http://localhost:5000/api/user/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Updated User",
        age: 30,
        role: "Manager"
      })
    });

    alert("Updated!");
    refresh(); // 🔥
  };

  return (
    <div className="card">
      <h2>Update Full Profile</h2>
      <button onClick={updateUser}>Update</button>
    </div>
  );
}

export default UpdateProfile;