// const express = require('express');
// const cors = require('cors');

// const app = express();
// app.use(cors());

// app.get("/api/users",(req,res)=> {
//     console.log("GET request received at /api/users");

// res.json({
//     users:["Alice", "Bob", "Charlie"]
// });
// });

// app.listen(5000, () => {
//     console.log('Server is running on http://localhost:5000');
// });

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
//GET route Exists
app.get("api/user", (req,res) => {
    console.log("GET /api/user called");

    res.json({
        name:"Alice",
        age:30,
        role:"developer",
    });
});

app.listen(5000,() =>{
    console.log("Backend running on http://Localhost:5000");
});