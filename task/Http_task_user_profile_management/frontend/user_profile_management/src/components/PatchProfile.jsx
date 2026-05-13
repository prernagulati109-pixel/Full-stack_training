function PatchProfile({ refresh }) {
  const updateRole = async () => {
    await fetch("http://localhost:5000/api/user/1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "Senior Dev" })
    });

    alert("Role Updated!");
    refresh(); // 🔥
  };

  return (
    <div className="card">
      <h2>Update Role Only</h2>
      <button onClick={updateRole}>Update Role</button>
    </div>
  );
}

export default PatchProfile;