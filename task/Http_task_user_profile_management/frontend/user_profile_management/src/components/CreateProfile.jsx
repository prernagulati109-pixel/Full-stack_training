import { useState } from "react";

function CreateProfile({ refresh }) {
  const [form, setForm] = useState({ name: "", age: "", role: "" });

  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("User Created!");
    refresh(); // 🔥 IMPORTANT
  };

  return (
    <div className="card">
      <h2>Create Profile</h2>

      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Age" onChange={e => setForm({...form, age: e.target.value})} />
      <input placeholder="Role" onChange={e => setForm({...form, role: e.target.value})} />

      <button onClick={handleSubmit}>Create</button>
    </div>
  );
}

export default CreateProfile;