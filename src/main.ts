import OpenAI from "openai";

const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static("static")) // carpeta static

const port = 3000;

app.listen(port, () => {
    console.log(`listening on port ${port}`)
})

