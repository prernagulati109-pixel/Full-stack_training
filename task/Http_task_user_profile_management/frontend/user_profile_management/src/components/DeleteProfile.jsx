function DeleteProfile({ refresh }) {
  const deleteUser = async () => {
    const res = await fetch("http://localhost:5000/api/user/1", {
      method: "DELETE"
    });

    const data = await res.json();
    alert(data.message);

    refresh(); // 🔥
  };

  return (
    <div className="card">
      <h2>Delete Profile</h2>
      <button onClick={deleteUser}>Delete</button>
    </div>
  );
}

export default DeleteProfile;