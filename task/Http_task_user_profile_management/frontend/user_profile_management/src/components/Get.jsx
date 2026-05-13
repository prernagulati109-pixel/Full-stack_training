import { useContext } from "react";
import { UserContext } from "../App";

const Get = () => {
    const [data, setData] = useState(null);
    useEffect(() => {
       fetch('http://localhost:5000/app/api/data')
            .then (response => response.json())
            .then (data => {
                console.log("Frontend received data:", data);
                setData(data);
            })
    }, []);

    return (
        <div>
            <h1>My App</h1>
            {data ? <p>{data.message}</p> : <p>Loading...</p>}
        </div>
    );
}