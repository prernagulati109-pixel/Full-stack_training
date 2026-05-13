import { useContext } from "react";
import { UserContext} from "./UserContext";

function Navbar(){
    const {user} = useContext(UserContext);

    console.log("Navbar rendered | user =", user);

    return(
        <div style={{ border: "2px solid gray", padding: 10}}>
            <h1>My App</h1>
      
      {user ? (
        <p>✅ Logged in as: {user.name}</p>
      ) : (
        <p>❌ Not logged in</p>
      )}
    </div>
  );
}

export default Navbar;