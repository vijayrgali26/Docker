const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Frontend running on http://localhost:${PORT}`);
});