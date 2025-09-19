const fs = require("fs");
const path = require("path");
const express = require('express');
const status = require('express-status-monitor');

const app = express();

const filePath = path.join(__dirname, "sample.txt");

const PORT = 8000;

app.use(status());

app.get('/', (req, res) => {
    const stream = fs.createReadStream(filePath, { encoding: 'utf-8' });
    stream.on('data', (chunk) => res.write(chunk));
    stream.on('end', () => res.end());
    stream.on('error', (err) => {
        return res.write(err.message);
    });
});

app.listen(PORT, () => {
    console.log(`Server is listing on: ${PORT}`);
});