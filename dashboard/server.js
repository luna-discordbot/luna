// Import Express
const express = require('express');

// Create website
const app = express();

// Serve assets folder
app.use(
    '/assets',
    express.static(__dirname + '/assets')
);

// Home page
app.get('/', (req, res) => {

    res.sendFile(
        __dirname + '/public/index.html'
    );

});

// Login page
app.get('/login', (req, res) => {

    res.sendFile(
        __dirname + '/public/login.html'
    );

});

// About page
app.get('/about', (req, res) => {

    res.send(`
        <h1>About Luna</h1>

        <p>
            Luna is a Discord community
            management bot.
        </p>

        <a href="/">Home</a>
    `);

});

// Start website
app.listen(3000, () => {

    console.log(
        '🌙 Dashboard running'
    );

});