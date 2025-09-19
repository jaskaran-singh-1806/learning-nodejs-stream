# Node.js Streams & Real-Time Monitoring Project 🚀

This project demonstrates **streaming files with Node.js** and integrates the `express-status-monitor` package for real-time server monitoring. The Express API serves a text file using streaming, and displays server metrics at `/status`. The project is ideal for learning efficient file serving and live server monitoring.

---

## Project Purpose

- **Learn and explore Node.js streams** for efficient, scalable file serving.
- **Visualize server status** in real time with [express-status-monitor](https://www.npmjs.com/package/express-status-monitor).
- Provide a minimal, modern Express server example using streaming for large files.

---

## Features

- **Streams content from `sample.txt`** at the root route (`/`), using `fs.createReadStream`.
- **Real-time server dashboard** available at `/status` for monitoring server health.
- Handles large files efficiently—with low memory usage.
- Beginner-friendly, simple code structure with Node.js core modules and popular middleware.

---

## Project Structure

| File         | Purpose                                                      |
|--------------|--------------------------------------------------------------|
| `sample.txt` | Text file streamed via the API (create your own, any size).  |
| `index.js`   | Main server code: Express setup, file streaming, monitoring. |
| `README.md`  | Project documentation                                        |

---

## How It Works

- The Express server listens on port `8000`.
- The root endpoint `/` streams and returns the contents of `sample.txt` using a readable stream.
- The middleware `express-status-monitor` provides a server metrics dashboard at `/status`.

### Main Process Flow

```mermaid
flowchart TD
    A[Incoming HTTP Request: /] --> B{fs.createReadStream sample.txt}
    B -- Error --> C[Return Error Response]
    B -- Data Chunk --> D[Write Chunk to Response]
    D --> E{End of File?}
    E -- No --> B
    E -- Yes --> F[End Response]
```

---

## Quick Start

### 1. Install Dependencies

```packagemanagers
{
    "commands": {
        "npm": "npm install express express-status-monitor",
        "yarn": "yarn add express express-status-monitor",
        "pnpm": "pnpm add express express-status-monitor",
        "bun": "bun add express express-status-monitor"
    }
}
```

### 2. Create a `sample.txt` File

Add a `sample.txt` file in your project root.  
- For testing with **large files** (e.g., to see the benefit of streams), create a big file:

```bash
# Create a 400 MB file for stress testing
base64 /dev/urandom | head -c 400000000 > sample.txt
```

### 3. Run the Server

```bash
node index.js
```

- Server available at: [http://localhost:8000](http://localhost:8000)
- Monitor dashboard: [http://localhost:8000/status](http://localhost:8000/status)

---

## API Endpoints

### Get Sample File Content

```api
{
    "title": "Get Sample File Content (Streamed)",
    "description": "Streams and returns the contents of 'sample.txt'. Efficient for large files.",
    "method": "GET",
    "baseUrl": "http://localhost:8000",
    "endpoint": "/",
    "headers": [],
    "queryParams": [],
    "pathParams": [],
    "bodyType": "none",
    "requestBody": "",
    "formData": [],
    "responses": {
        "200": {
            "description": "Streams the contents of sample.txt. Large files are handled efficiently.",
            "body": "This is the content of sample.txt (streamed).\n"
        },
        "500": {
            "description": "File error (e.g., not found).",
            "body": "ENOENT: no such file or directory, open 'sample.txt'"
        }
    }
}
```

### Server Status Dashboard

```api
{
    "title": "Server Status Dashboard",
    "description": "Interactive real-time dashboard for server health and activity.",
    "method": "GET",
    "baseUrl": "http://localhost:8000",
    "endpoint": "/status",
    "headers": [],
    "queryParams": [],
    "pathParams": [],
    "bodyType": "none",
    "requestBody": "",
    "formData": [],
    "responses": {
        "200": {
            "description": "Returns the HTML dashboard for server status.",
            "body": "<!DOCTYPE html>... (dashboard HTML output) ..."
        }
    }
}
```

---

## Code Overview

Below is the updated main server logic using streams:

```js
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
        res.write(err.message);
        res.end();
    });
});

app.listen(PORT, () => {
    console.log(`Server is listening on: ${PORT}`);
});
```

---

## How to Stress Test `express-status-monitor` with Large Files 🧪

To **see the power of streams and monitor server behavior with large files**:

1. Generate a 400 MB file as shown earlier.
2. Start the server.
3. Open two browser tabs:
    - [http://localhost:8000/](http://localhost:8000/) (to trigger the large file stream)
    - [http://localhost:8000/status](http://localhost:8000/status) (to watch the dashboard)
4. Observe memory, CPU, and request statistics on the `/status` dashboard.

---

## What is `express-status-monitor`? 📊

`express-status-monitor` adds a **self-hosted, real-time monitoring dashboard** to your Express app.  
It visualizes:
- CPU and memory usage
- Load, response time, and requests
- Error and status codes

This helps you **diagnose performance issues or bottlenecks**—especially when serving large files via streams.

---

## Learning Highlights

- **Node.js Streams:** Now using `fs.createReadStream` for efficient, non-blocking file serving—even for huge files.
- **Express Middleware:** Shows how to add and use third-party middleware like `express-status-monitor`.
- **API Basics:** Demonstrates route creation, error handling, and streaming in Express.
- **Performance Monitoring:** Real-time dashboard helps visualize server behavior under load.

---

## Next Steps & Experiments

- Add error-handling middleware for cleaner error responses.
- Try serving different file types (e.g., images, videos) to see streaming benefits.
- Benchmark memory usage with `/status` while handling large files and multiple clients.
- Add authentication or rate-limiting for the `/status` dashboard if deploying to production.

---

Happy Streaming & Monitoring! 🎉