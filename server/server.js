// server.js
// Simple Express server for the Food Proof-of-Concept application.

const express = require("express");
const foodStore = require("./foodStore");

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.get("/foods", (req, res) => {

    console.log("GET /foods requested");

    res.json(foodStore.getAll());

});

app.use((req, res) => {

    console.log("404 - Page Not Found");

    res.status(404).send("404 - Resource Not Found");

});

const PORT = process.env.PORT || 3000;

// Only start the server if this file is run directly
if (require.main === module) {

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

}

module.exports = app;