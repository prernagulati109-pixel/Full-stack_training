const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({
    origin: 'http://localhost:5173', 
}));

app.get('/api/data', (req, res) => {
    console.log("Backend received request from frontend");

    res.json({
        message: "Hello from the backend to frontend",
        time:new Date().toLocaleTimeString()
    })
});

app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000');
});