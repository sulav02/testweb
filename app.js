const express = require('express');
const dotenv = require('dotenv');
const app = express();
dotenv.config()
const PORT = process.env.PORT;

app.get('/', (req, res) => {
    res.send('Hello from Express 🎉');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});