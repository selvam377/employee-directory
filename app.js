const express = require("express");
const { version } = require("./package.json"); // version label comes from package.json

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET / - home page with version/release label
app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My App</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f6f9; margin: 0; text-align: center; padding-top: 80px; }
    .badge { display: inline-block; background: #2c3e50; color: #fff;
             padding: 6px 14px; border-radius: 20px; font-size: 14px; }
  </style>
</head>
<body>
  <h1>Hello, world!</h1>
  <p><span class="badge">Version v${version}</span></p>
  <p><a href="/health">Health check</a></p>
</body>
</html>`);
});

// GET /health - returns HTTP 200 with JSON
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
