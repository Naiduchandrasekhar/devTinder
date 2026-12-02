const express  = require('express');

const app = express();

app.use("/test", (req, res) => {
    res.send('Test the server!');
});

app.use("/namaste", (req, res) => {
    res.send('Namaste from the server!');
});

app.use("/", (req, res) => {
    res.send('Dashboard Page from the server!');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})