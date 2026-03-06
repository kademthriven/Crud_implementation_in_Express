const express = require('express');
const app = express();
const port = 5000;

const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');

// Home Route
app.get('/', (req, res) => {
    res.send("Welcome to the Student & Course Portal API!");
});

// Use Routers
app.use('/students', studentRoutes);
app.use('/courses', courseRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).send("Page not found");
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});