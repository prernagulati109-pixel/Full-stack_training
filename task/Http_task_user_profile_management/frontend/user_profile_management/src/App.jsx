import { useEffect, useState } from "react";
import ViewProfile from "./components/ViewProfile";
import CreateProfile from "./components/CreateProfile";
import UpdateProfile from "./components/UpdateProfile";
import PatchProfile from "./components/PatchProfile";
import DeleteProfile from "./components/DeleteProfile";

function App() {
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/user/1");
      const data = await res.json();
      setUser(data);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="container">
      <h1>User Profile System</h1>

      <ViewProfile user={user} />
      <CreateProfile refresh={fetchUser} />
      <UpdateProfile refresh={fetchUser} />
      <PatchProfile refresh={fetchUser} />
      <DeleteProfile refresh={fetchUser} />
    </div>
  );
}

export default App;